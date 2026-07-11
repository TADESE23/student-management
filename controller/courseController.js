const db = require("../db/dbConfig");

const getAllCourses = async (req, res) => {
  try {
    const [courses] = await db.query(`
      SELECT c.*, d.department_name, CONCAT(i.first_name, ' ', i.last_name) AS instructor_name
      FROM courses c
      LEFT JOIN departments d ON c.department_id = d.department_id
      LEFT JOIN instructors i ON c.instructor_id = i.instructor_id
    `);
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const getCourseById = async (req, res) => {
  const { id } = req.params;
  try {
    const [course] = await db.query(`SELECT * FROM courses WHERE course_id=?`, [
      id,
    ]);
    res.json(course[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const createCourse = async (req, res) => {
  const {
    course_code,
    course_name,
    description,
    credits,
    department_id,
    instructor_id,
    semester,
    year,
    capacity,
    prerequisites,
  } = req.body;

  try {
    await db.query(
      `INSERT INTO courses 
       (course_code, course_name, description, credits, department_id, instructor_id, semester, year, capacity, prerequisites)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        course_code,
        course_name,
        description,
        credits,
        department_id,
        instructor_id,
        semester,
        year,
        capacity,
        prerequisites,
      ]
    );
    res.status(201).json({ msg: "Course created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const updateCourse = async (req, res) => {
  const { id } = req.params;
  const {
    course_code,
    course_name,
    description,
    credits,
    department_id,
    instructor_id,
    semester,
    year,
    capacity,
    prerequisites,
  } = req.body;

  try {
    await db.query(
      `UPDATE courses 
       SET course_code=?, course_name=?, description=?, credits=?, department_id=?, instructor_id=?, semester=?, year=?, capacity=?, prerequisites=?
       WHERE course_id=?`,
      [
        course_code,
        course_name,
        description,
        credits,
        department_id,
        instructor_id,
        semester,
        year,
        capacity,
        prerequisites,
        id,
      ]
    );
    res.json({ msg: "Course updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(`DELETE FROM courses WHERE course_id=?`, [id]);
    res.json({ msg: "Course deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// 🔥 New: Get courses assigned to a specific instructor
const getInstructorCourses = async (req, res) => {
  const { id } = req.params; // instructor_id
  try {
    const [courses] = await db.query(
      `SELECT c.*, d.department_name
       FROM courses c
       LEFT JOIN departments d ON c.department_id = d.department_id
       WHERE c.instructor_id = ?`,
      [id]
    );
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
// Assign instructor to a course
const assignInstructor = async (req, res) => {
  const { id } = req.params; // course_id
  const { instructor_id } = req.body;

  if (!instructor_id) {
    return res.status(400).json({ msg: "Instructor ID is required" });
  }

  try {
    await db.query(`UPDATE courses SET instructor_id=? WHERE course_id=?`, [
      instructor_id,
      id,
    ]);
    res.json({ msg: "Instructor assigned successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getInstructorCourses, // ✅ included here
  assignInstructor,
};
