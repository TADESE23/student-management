const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controller/studentController");

const router = express.Router();

// Require authentication for all student routes
router.use(protect);

// GET all students
router.get("/", getAllStudents);

// GET single student by ID
router.get("/:id", getStudentById);

// POST new student
router.post("/", createStudent);

// PUT update student by ID
router.put("/:id", updateStudent);

// DELETE student by ID
router.delete("/:id", deleteStudent);

module.exports = router;
