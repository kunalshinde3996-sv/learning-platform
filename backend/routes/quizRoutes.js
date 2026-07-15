const express = require('express');
const { body } = require('express-validator');
const {
  createQuiz,
  getQuizByCourse,
  submitQuiz,
  getAttemptsForQuiz,
} = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

const createQuizValidation = [
  body('course').isMongoId().withMessage('A valid course id is required'),
  body('title').optional().trim(),
  body('questions')
    .isArray({ min: 1 })
    .withMessage('At least one question is required'),
  body('questions.*.question').notEmpty().withMessage('Question text is required'),
  body('questions.*.options')
    .isArray({ min: 2 })
    .withMessage('Each question needs at least 2 options'),
  body('questions.*.correctAnswer')
    .notEmpty()
    .withMessage('correctAnswer is required for each question'),
  body('passingScore')
    .isInt({ min: 0, max: 100 })
    .withMessage('passingScore must be a number between 0 and 100'),
];

const submitQuizValidation = [
  body('answers').isArray({ min: 1 }).withMessage('answers must be a non-empty array'),
  body('answers.*.question').isMongoId().withMessage('Each answer needs a valid question id'),
  body('answers.*.selectedAnswer')
    .notEmpty()
    .withMessage('Each answer needs a selectedAnswer'),
];

// POST /api/quiz - instructor creates a quiz for their course
router.post('/', authMiddleware, roleMiddleware('instructor'), createQuizValidation, createQuiz);

// GET /api/quiz/:courseId - fetch the quiz for a course (answers hidden)
router.get('/:courseId', authMiddleware, getQuizByCourse);

// POST /api/quiz/:quizId/submit - student submits answers, gets auto-graded
router.post(
  '/:quizId/submit',
  authMiddleware,
  roleMiddleware('student'),
  submitQuizValidation,
  submitQuiz
);

// GET /api/quiz/:quizId/attempts - student's own attempts, or all attempts for the instructor
router.get('/:quizId/attempts', authMiddleware, getAttemptsForQuiz);

module.exports = router;
