const express = require('express');
const router = express.Router();

const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  addCourseContent,
} = require('../controllers/courseController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const uploadMiddleware = require('../middleware/uploadMiddleware');

router.post('/', authMiddleware, roleMiddleware('instructor'), createCourse);
router.get('/', getCourses);
router.get('/:courseId', getCourseById);
router.put('/:courseId', authMiddleware, roleMiddleware('instructor'), updateCourse);
router.delete('/:courseId', authMiddleware, roleMiddleware('instructor'), deleteCourse);

router.post(
  '/:courseId/content',
  authMiddleware,
  roleMiddleware('instructor'),
  uploadMiddleware.single('file'),
  addCourseContent
);

module.exports = router;