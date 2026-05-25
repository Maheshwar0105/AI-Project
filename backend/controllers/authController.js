const jwt = require('jsonwebtoken');
const User = require('../models/User');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role: role || 'user'
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email }).select('+password');

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isFaceRegistered: user.isFaceRegistered,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Register face descriptor
// @route   POST /api/auth/register-face
// @access  Private
const registerFace = async (req, res) => {
    const { descriptor } = req.body;

    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.faceDescriptor = descriptor;
        user.isFaceRegistered = true;
        await user.save();

        res.json({ message: 'Face registered successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Login with face descriptor
// @route   POST /api/auth/face-login
// @access  Public
const faceLogin = async (req, res) => {
    const { descriptor } = req.body;

    try {
        // This is a naive way for small datasets: fetch all users with face descriptors
        // For large datasets, use vector search in MongoDB (Atlas Vector Search)
        const users = await User.find({ isFaceRegistered: true });

        let bestMatch = null;
        let lowestDistance = 0.6; // face-api.js default threshold

        users.forEach(user => {
            const distance = euclideanDistance(descriptor, user.faceDescriptor);
            if (distance < lowestDistance) {
                lowestDistance = distance;
                bestMatch = user;
            }
        });

        if (bestMatch) {
            res.json({
                _id: bestMatch._id,
                name: bestMatch.name,
                email: bestMatch.email,
                role: bestMatch.role,
                token: generateToken(bestMatch._id)
            });
        } else {
            res.status(401).json({ message: 'Face not recognized' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Helper to calculate Euclidean distance
const euclideanDistance = (arr1, arr2) => {
    return Math.sqrt(
        arr1.reduce((sum, val, i) => sum + Math.pow(val - arr2[i], 2), 0)
    );
};

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

module.exports = {
    registerUser,
    loginUser,
    registerFace,
    faceLogin
};
