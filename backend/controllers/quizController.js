const { validationResult } = require('express-validator');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const Course = require('../models/Course');
const { sendSuccess, sendError } = require('../utils/apiResponse');

// @route   POST /api/quiz
// @access  Private (instructor only)
const createQuiz = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 400, 'Validation failed', errors.array());
    }

    const { course, title, questions, passingScore } = req.body;

    const courseDoc = await Course.findById(course);
    if (!courseDoc) {
      return sendError(res, 404, 'Course not found');
    }

    // Only the instructor who owns the course can attach a quiz to it
    if (courseDoc.instructor.toString() !== req.user.userId) {
      return sendError(res, 403, 'You do not own this course');
    }

    // Every question's correctAnswer must be one of its own options
    for (const q of questions) {
      if (!q.options.includes(q.correctAnswer)) {
        return sendError(
          res,
          400,
          `correctAnswer "${q.correctAnswer}" must match one of the provided options`
        );
      }
    }

    const quiz = await Quiz.create({
      course,
      title,
      questions,
      passingScore,
    });

    return sendSuccess(res, 201, { quiz }, 'Quiz created successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to create quiz');
  }
};

// @route   GET /api/quiz/:courseId
// @access  Private (student or instructor)
// Never exposes correctAnswer to the client.
const getQuizByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const quiz = await Quiz.findOne({ course: courseId });
    if (!quiz) {
      return sendError(res, 404, 'No quiz found for this course');
    }

    const sanitizedQuiz = {
      _id: quiz._id,
      course: quiz.course,
      title: quiz.title,
      passingScore: quiz.passingScore,
      questions: quiz.questions.map((q) => ({
        _id: q._id,
        question: q.question,
        options: q.options,
      })),
    };

    return sendSuccess(res, 200, { quiz: sanitizedQuiz }, 'Quiz fetched successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch quiz');
  }
};

// @route   POST /api/quiz/:quizId/submit
// @access  Private (student only)
// Auto-grades by comparing submitted answers to Quiz.questions.correctAnswer.
const submitQuiz = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 400, 'Validation failed', errors.array());
    }

    const { quizId } = req.params;
    const { answers } = req.body; // [{ question: <questionId>, selectedAnswer: <string> }]

    const quiz = await Quiz.findById(quizId);
    if (!quiz) {
      return sendError(res, 404, 'Quiz not found');
    }

    const correctAnswerMap = new Map(
      quiz.questions.map((q) => [q._id.toString(), q.correctAnswer])
    );

    let correctCount = 0;
    for (const answer of answers) {
      const correctAnswer = correctAnswerMap.get(answer.question);
      if (correctAnswer !== undefined && correctAnswer === answer.selectedAnswer) {
        correctCount += 1;
      }
    }

    const totalQuestions = quiz.questions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);
    const passed = score >= quiz.passingScore;

    const attempt = await QuizAttempt.create({
      student: req.user.userId,
      quiz: quizId,
      answers,
      score,
      passed,
    });

    return sendSuccess(
      res,
      201,
      {
        attemptId: attempt._id,
        score,
        passed,
        correctCount,
        totalQuestions,
        passingScore: quiz.passingScore,
      },
      passed ? 'Quiz passed' : 'Quiz not passed'
    );
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to submit quiz');
  }
};

// @route   GET /api/quiz/:quizId/attempts
// @access  Private (student sees own, instructor sees all for their course's quiz)
const getAttemptsForQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;

    const quiz = await Quiz.findById(quizId).populate('course');
    if (!quiz) {
      return sendError(res, 404, 'Quiz not found');
    }

    let filter = { quiz: quizId };

    if (req.user.role === 'student') {
      filter.student = req.user.userId;
    } else if (req.user.role === 'instructor') {
      if (quiz.course.instructor.toString() !== req.user.userId) {
        return sendError(res, 403, 'You do not own this course');
      }
    }

    const attempts = await QuizAttempt.find(filter).populate('student', 'name email');

    return sendSuccess(res, 200, { attempts }, 'Attempts fetched successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch attempts');
  }
};

module.exports = { createQuiz, getQuizByCourse, submitQuiz, getAttemptsForQuiz };
