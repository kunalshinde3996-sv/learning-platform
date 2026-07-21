const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Quiz = require('../models/Quiz');
const QuizAttempt = require('../models/QuizAttempt');
const Certificate = require('../models/Certificate');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);
    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    const existing = await Certificate.findOne({
      student: req.user.userId,
      course: courseId,
    });
    if (existing) {
      return sendSuccess(res, 200, { certificate: existing }, 'Certificate already issued');
    }

    const quiz = await Quiz.findOne({ course: courseId });
    if (!quiz) {
      return sendError(res, 404, 'No quiz found for this course');
    }

    const passingAttempt = await QuizAttempt.findOne({
      student: req.user.userId,
      quiz: quiz._id,
      passed: true,
    });

    if (!passingAttempt) {
      return sendError(res, 403, 'You must pass the course quiz before a certificate can be issued');
    }

    const enrollment = await Enrollment.findOne({
      student: req.user.userId,
      course: courseId,
    });

    if (!enrollment || enrollment.progress < 100) {
      return sendError(res, 403, 'You must complete 100% of the course before a certificate can be issued');
    }

    const certificate = new Certificate({
      student: req.user.userId,
      course: courseId,
    });

    const clientOrigin = process.env.CLIENT_ORIGIN?.split(',')[0] || 'http://localhost:5173';
    certificate.certificateUrl = `${clientOrigin}/certificates/${certificate._id}`;
    await certificate.save();

    return sendSuccess(res, 201, { certificate }, 'Certificate issued successfully');
  } catch (error) {
    if (error.code === 11000) {
      return sendError(res, 400, 'Certificate already exists for this course');
    }
    return sendError(res, 500, error.message || 'Failed to generate certificate');
  }
};

const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ student: req.user.userId })
      .populate('course', 'title')
      .sort({ issuedAt: -1 });

    return sendSuccess(res, 200, { certificates }, 'Certificates fetched successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch certificates');
  }
};

const getCertificateById = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findById(certificateId)
      .populate('student', 'name')
      .populate('course', 'title');

    if (!certificate) {
      return sendError(res, 404, 'Certificate not found');
    }

    if (certificate.student._id.toString() !== req.user.userId) {
      return sendError(res, 403, 'Access denied');
    }

    return sendSuccess(
      res,
      200,
      {
        certificate: {
          _id: certificate._id,
          studentName: certificate.student.name,
          courseName: certificate.course.title,
          completionDate: certificate.issuedAt,
          certificateUrl: certificate.certificateUrl,
        },
      },
      'Certificate fetched successfully'
    );
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch certificate');
  }
};

module.exports = { generateCertificate, getMyCertificates, getCertificateById };