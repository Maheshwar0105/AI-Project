const Attendance = require('../models/Attendance');
const { Parser } = require('json2csv');

// @desc    Mark attendance
// @route   POST /api/attendance/mark
// @access  Private
const markAttendance = async (req, res) => {
    try {
        const today = new Date().toISOString().split('T')[0];

        // Check if already marked for today
        const existingRecord = await Attendance.findOne({
            user: req.user._id,
            date: today
        });

        if (existingRecord) {
            return res.status(400).json({ message: 'Attendance already marked for today' });
        }

        const attendance = await Attendance.create({
            user: req.user._id,
            date: today,
            status: 'Present'
        });

        res.status(201).json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's attendance records
// @route   GET /api/attendance/my
// @access  Private
const getMyAttendance = async (req, res) => {
    try {
        const records = await Attendance.find({ user: req.user._id }).sort({ loginTime: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all attendance records (Admin only)
// @route   GET /api/attendance/all
// @access  Private/Admin
const getAllAttendance = async (req, res) => {
    try {
        const { date, user } = req.query;
        let query = {};
        
        if (date) query.date = date;
        if (user) query.user = user;

        const records = await Attendance.find(query)
            .populate('user', 'name email')
            .sort({ loginTime: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Export attendance to CSV
// @route   GET /api/attendance/export
// @access  Private/Admin
const exportAttendance = async (req, res) => {
    try {
        const records = await Attendance.find()
            .populate('user', 'name email')
            .sort({ loginTime: -1 });

        const fields = [
            { label: 'Date', value: 'date' },
            { label: 'Name', value: 'user.name' },
            { label: 'Email', value: 'user.email' },
            { label: 'Login Time', value: 'loginTime' },
            { label: 'Status', value: 'status' }
        ];

        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(records);

        res.header('Content-Type', 'text/csv');
        res.attachment('attendance_report.csv');
        res.send(csv);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    markAttendance,
    getMyAttendance,
    getAllAttendance,
    exportAttendance
};
