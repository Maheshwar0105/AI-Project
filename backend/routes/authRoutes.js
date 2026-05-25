const express = require('express');
const router = express.Router();
const {
    registerUser,
    loginUser,
    registerFace,
    faceLogin
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/register-face', protect, registerFace);
router.post('/face-login', faceLogin);

module.exports = router;
