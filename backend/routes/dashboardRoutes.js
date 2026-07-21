const express = require('express');
const router = express.Router();

const { getStudentDashboard, getInstructorDashboard } = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.get('/student', authMiddleware, roleMiddleware('student'), getStudentDashboard);
router.get('/instructor', authMiddleware, roleMiddleware('instructor'), getInstructorDashboard);

module.exports = router;