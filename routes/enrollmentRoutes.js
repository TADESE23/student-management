// routes/enrollments.js
const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getEnrollments,
  updateEnrollmentGrade,
} = require("../controller/enrollmentController");

const router = express.Router();

// Protect all enrollment routes
router.use(protect);

// GET /api/enrollments?student_id=... OR ?course_id=...
router.get("/", getEnrollments);

// PUT /api/enrollments/:enrollment_id/grade
router.put("/:enrollment_id/grade", updateEnrollmentGrade);

module.exports = router;
