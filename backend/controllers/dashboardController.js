const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Certificate = require('../models/Certificate');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.userId;

    const enrollments = await Enrollment.find({ student: studentId }).populate({
      path: 'course',
      select: 'title instructor content',
      populate: { path: 'instructor', select: 'name' },
    });

    const certificatesCount = await Certificate.countDocuments({ student: studentId });

    const totalCourses = enrollments.length;
    const avgProgress =
      totalCourses === 0
        ? 0
        : Math.round(
            enrollments.reduce((sum, e) => sum + e.progress, 0) / totalCourses
          );

    const courses = enrollments.map((e) => ({
      enrollmentId: e._id,
      courseId: e.course?._id,
      title: e.course?.title || 'Untitled course',
      instructor: e.course?.instructor?.name || 'Unknown',
      progress: e.progress,
    }));

    return sendSuccess(
      res,
      200,
      {
        stats: {
          coursesEnrolled: totalCourses,
          avgProgress,
          certificatesEarned: certificatesCount,
        },
        courses,
      },
      'Student dashboard fetched successfully'
    );
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch student dashboard');
  }
};

const getInstructorDashboard = async (req, res) => {
  try {
    const instructorId = req.user.userId;

    const courses = await Course.find({ instructor: instructorId });
    const courseIds = courses.map((c) => c._id);

    const totalStudents = await Enrollment.countDocuments({ course: { $in: courseIds } });
    const certificatesIssued = await Certificate.countDocuments({ course: { $in: courseIds } });

    const courseSummaries = await Promise.all(
      courses.map(async (course) => {
        const enrolledCount = await Enrollment.countDocuments({ course: course._id });
        return {
          courseId: course._id,
          title: course.title,
          isPublished: course.isPublished,
          enrolledCount,
        };
      })
    );

    return sendSuccess(
      res,
      200,
      {
        stats: {
          totalCourses: courses.length,
          totalStudents,
          certificatesIssued,
        },
        courses: courseSummaries,
      },
      'Instructor dashboard fetched successfully'
    );
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch instructor dashboard');
  }
};

module.exports = { getStudentDashboard, getInstructorDashboard };