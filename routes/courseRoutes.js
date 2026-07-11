const express = require("express");
const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getInstructorCourses,
  assignInstructor,
} = require("../controller/courseController");

const router = express.Router();

router.get("/", getAllCourses);
router.get("/:id", getCourseById);
router.post("/", createCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

// route
router.put("/assign/:id", assignInstructor);

router.get("/instructor/:id", getInstructorCourses);

module.exports = router;
