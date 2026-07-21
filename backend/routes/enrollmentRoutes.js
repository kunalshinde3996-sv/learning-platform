const express = require("express");
const { body } = require("express-validator");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  enrollCourse,
  getMyEnrollments,
  getCourseEnrollments,
  updateProgress,
} = require("../controllers/enrollmentController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  [
    body("course")
      .isMongoId()
      .withMessage("A valid course id is required"),
  ],
  enrollCourse
);

router.get(
  "/me",
  authMiddleware,
  roleMiddleware("student"),
  getMyEnrollments
);

router.get(
  "/course/:courseId",
  authMiddleware,
  roleMiddleware("instructor"),
  getCourseEnrollments
);

router.patch(
  "/:enrollmentId/progress",
  authMiddleware,
  roleMiddleware("student"),
  [
    body("completedLessonId")
      .notEmpty()
      .withMessage("Lesson ID is required"),
  ],
  updateProgress
);

module.exports = router;