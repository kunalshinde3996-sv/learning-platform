const { validationResult } = require("express-validator");

const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

const {
  sendSuccess,
  sendError,
} = require("../utils/apiResponse");

const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.userId,
    }).populate({
      path: "course",
      select: "title description content isPublished",
    });

    return sendSuccess(
      res,
      200,
      { enrollments },
      "Enrollments fetched successfully"
    );
  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error");
  }
};

const getCourseEnrollments = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId);

    if (!course) {
      return sendError(res, 404, "Course not found");
    }

    if (course.instructor.toString() !== req.user.userId) {
      return sendError(res, 403, "Access denied");
    }

    const enrollments = await Enrollment.find({
      course: courseId,
    }).populate({
      path: "student",
      select: "name email",
    });

    return sendSuccess(
      res,
      200,
      { enrollments },
      "Course enrollments fetched successfully"
    );

  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error");
  }
};

const updateProgress = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 400, "Validation failed", errors.array());
    }

    const { enrollmentId } = req.params;
    const { completedLessonId } = req.body;

    const enrollment = await Enrollment.findById(enrollmentId);

    if (!enrollment) {
      return sendError(res, 404, "Enrollment not found");
    }

    if (enrollment.student.toString() !== req.user.userId) {
      return sendError(res, 403, "Access denied");
    }

    const course = await Course.findById(enrollment.course);

    if (!course) {
      return sendError(res, 404, "Course not found");
    }

    if (
      enrollment.completedLessons.some(
        lesson => lesson.toString() === completedLessonId
      )
    ) {
      return sendError(res, 400, "Lesson already completed");
    }

    enrollment.completedLessons.push(completedLessonId);

    const totalLessons = course.content.length;

    enrollment.progress =
      totalLessons === 0
        ? 0
        : Math.round(
            (enrollment.completedLessons.length / totalLessons) * 100
          );

    await enrollment.save();

    return sendSuccess(
      res,
      200,
      { enrollment },
      "Progress updated successfully"
    );

  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error");
  }
};

const enrollCourse = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendError(res, 400, "Validation failed", errors.array());
    }

    const { course } = req.body;

    const existingCourse = await Course.findById(course);

    if (!existingCourse) {
      return sendError(res, 404, "Course not found");
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user.userId,
      course,
    });

    if (existingEnrollment) {
      return sendError(res, 400, "You are already enrolled in this course");
    }

    const enrollment = await Enrollment.create({
      student: req.user.userId,
      course,
      progress: 0,
      completedLessons: [],
    });

    return sendSuccess(
      res,
      201,
      { enrollment },
      "Enrollment successful"
    );

  } catch (error) {
    console.error(error);
    return sendError(res, 500, "Internal Server Error");
  }
};

module.exports = {
  enrollCourse,
  getMyEnrollments,
  getCourseEnrollments,
  updateProgress,
};