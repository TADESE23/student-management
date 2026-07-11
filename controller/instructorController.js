const db = require("../db/dbConfig");

const getAllInstructors = async (req, res) => {
  try {
    const [instructors] = await db.query(`
      SELECT i.*, u.username, d.department_name
      FROM instructors i
      JOIN users u ON i.user_id=u.user_id
      LEFT JOIN departments d ON i.department_id=d.department_id
    `);
    res.json(instructors);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const getInstructorById = async (req, res) => {
  const { id } = req.params;
  try {
    const [instructor] = await db.query(
      `SELECT * FROM instructors WHERE instructor_id=?`,
      [id]
    );
    res.json(instructor[0]);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const createInstructor = async (req, res) => {
  const {
    user_id,
    first_name,
    last_name,
    email,
    title,
    department_id,
    hire_date,
    office_location,
    phone,
    bio,
  } = req.body;
  try {
    await db.query(
      `INSERT INTO instructors (user_id, first_name, last_name, email, title, department_id, hire_date, office_location, phone, bio)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        first_name,
        last_name,
        email,
        title,
        department_id,
        hire_date,
        office_location,
        phone,
        bio,
      ]
    );
    res.status(201).json({ msg: "Instructor created successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const updateInstructor = async (req, res) => {
  const { id } = req.params;
  const {
    first_name,
    last_name,
    email,
    title,
    department_id,
    hire_date,
    office_location,
    phone,
    bio,
  } = req.body;
  try {
    await db.query(
      `UPDATE instructors SET first_name=?, last_name=?, email=?, title=?, department_id=?, hire_date=?, office_location=?, phone=?, bio=? WHERE instructor_id=?`,
      [
        first_name,
        last_name,
        email,
        title,
        department_id,
        hire_date,
        office_location,
        phone,
        bio,
        id,
      ]
    );
    res.json({ msg: "Instructor updated successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const deleteInstructor = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(`DELETE FROM instructors WHERE instructor_id=?`, [id]);
    res.json({ msg: "Instructor deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  getAllInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  deleteInstructor,
};
