const express = require('express');
const router = express.Router();
const {
    markAttendance,
    getMyAttendance,
    getAllAttendance,
    exportAttendance
} = require('../controllers/attendanceController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/mark', protect, markAttendance);
router.get('/my', protect, getMyAttendance);
router.get('/all', protect, admin, getAllAttendance);
router.get('/export', protect, admin, exportAttendance);

module.exports = router;
