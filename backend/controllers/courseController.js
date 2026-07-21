const fs = require('fs');
const path = require('path');
const Course = require('../models/Course');
const { sendSuccess, sendError } = require('../utils/apiResponse');

const createCourse = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return sendError(res, 400, 'Title and description are required');
    }

    const course = await Course.create({
      title,
      description,
      instructor: req.user.userId,
      content: [],
    });

    return sendSuccess(res, 201, { course }, 'Course created successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to create course');
  }
};

const getCourses = async (req, res) => {
  try {
    const queryObj = { isPublished: true };

    if (req.user && req.user.role === 'instructor') {
      queryObj.$or = [{ isPublished: true }, { instructor: req.user.userId }];
      delete queryObj.isPublished;
    }

    const courses = await Course.find(queryObj)
      .populate('instructor', 'name email')
      .sort({ createdAt: -1 });

    return sendSuccess(res, 200, { courses }, 'Courses fetched successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch courses');
  }
};

const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate('instructor', 'name email');

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }

    return sendSuccess(res, 200, { course }, 'Course details fetched successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to fetch course details');
  }
};

const updateCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }
    if (course.instructor.toString() !== req.user.userId) {
      return sendError(res, 403, 'Not authorized to edit this course');
    }

    const { title, description, isPublished } = req.body;
    if (title !== undefined) course.title = title;
    if (description !== undefined) course.description = description;
    if (isPublished !== undefined) course.isPublished = isPublished;

    await course.save();
    return sendSuccess(res, 200, { course }, 'Course updated successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to update course');
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return sendError(res, 404, 'Course not found');
    }
    if (course.instructor.toString() !== req.user.userId) {
      return sendError(res, 403, 'Not authorized to delete this course');
    }

    course.content.forEach((item) => {
      if (item.type !== 'notes' && item.url) {
        const filePath = path.join(__dirname, '..', item.url);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    });

    await Course.findByIdAndDelete(courseId);
    return sendSuccess(res, 200, {}, 'Course deleted successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to delete course');
  }
};

const addCourseContent = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { type, title, notesBody } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return sendError(res, 404, 'Course not found');
    }
    if (course.instructor.toString() !== req.user.userId) {
      return sendError(res, 403, 'Not authorized to add content to this course');
    }
    if (!title || !type) {
      return sendError(res, 400, 'Please provide content title and type');
    }
    if (!['video', 'pdf', 'notes'].includes(type)) {
      return sendError(res, 400, "Type must be 'video', 'pdf', or 'notes'");
    }

    let urlValue;
    if (type === 'notes') {
      if (!notesBody) {
        return sendError(res, 400, 'notesBody is required for notes content');
      }
      urlValue = notesBody;
    } else {
      if (!req.file) {
        return sendError(res, 400, `Please upload a file for type: ${type}`);
      }
      const folder = type === 'video' ? 'videos' : 'pdfs';
      urlValue = `/uploads/${folder}/${req.file.filename}`;
    }

    course.content.push({ type, title, url: urlValue });
    await course.save();

    return sendSuccess(res, 201, { course }, 'Content added successfully');
  } catch (error) {
    return sendError(res, 500, error.message || 'Failed to add course content');
  }
};

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  addCourseContent,
};