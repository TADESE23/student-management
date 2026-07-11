const db = require("../db/dbConfig");

const getAllStudents = async (req, res) => {
  try {
    const [students] = await db.query(`
      SELECT s.*, u.username, d.department_name 
      FROM students s
      JOIN users u ON s.user_id = u.user_id
      LEFT JOIN departments d ON s.department_id = d.department_id
    `);
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const [student] = await db.query(
      `SELECT * FROM students WHERE student_id=?`,
      [id]
    );
    res.json(student[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const createStudent = async (req, res) => {
  const {
    user_id,
    first_name,
    last_name,
    email,
    date_of_birth,
    gender,
    phone,
    address,
    department_id,
    enrollment_date,
  } = req.body;
  try {
    await db.query(
      `INSERT INTO students (user_id, first_name, last_name, email, date_of_birth, gender, phone, address, department_id, enrollment_date)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        first_name,
        last_name,
        email,
        date_of_birth,
        gender,
        phone,
        address,
        department_id,
        enrollment_date,
      ]
    );
    res.status(201).json({ msg: "Student created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const updateStudent = async (req, res) => {
  const { id } = req.params;
  const {
    first_name,
    last_name,
    email,
    date_of_birth,
    gender,
    phone,
    address,
    department_id,
    enrollment_date,
  } = req.body;
  try {
    await db.query(
      `UPDATE students SET first_name=?, last_name=?, email=?, date_of_birth=?, gender=?, phone=?, address=?, department_id=?, enrollment_date=? WHERE student_id=?`,
      [
        first_name,
        last_name,
        email,
        date_of_birth,
        gender,
        phone,
        address,
        department_id,
        enrollment_date,
        id,
      ]
    );
    res.json({ msg: "Student updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query(`DELETE FROM students WHERE student_id=?`, [id]);
    res.json({ msg: "Student deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
