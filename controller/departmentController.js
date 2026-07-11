const db = require("../db/dbConfig");

const getAllDepartments = async (req, res) => {
  try {
    const [departments] = await db.query("SELECT * FROM departments");
    res.json(departments);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const getDepartmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const [department] = await db.query(
      "SELECT * FROM departments WHERE department_id=?",
      [id]
    );
    res.json(department[0]);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const createDepartment = async (req, res) => {
  const { department_name, department_head, contact_email } = req.body;
  try {
    await db.query(
      "INSERT INTO departments (department_name, department_head, contact_email) VALUES (?, ?, ?)",
      [department_name, department_head, contact_email]
    );
    res.status(201).json({ msg: "Department created successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const updateDepartment = async (req, res) => {
  const { id } = req.params;
  const { department_name, department_head, contact_email } = req.body;
  try {
    await db.query(
      "UPDATE departments SET department_name=?, department_head=?, contact_email=? WHERE department_id=?",
      [department_name, department_head, contact_email, id]
    );
    res.json({ msg: "Department updated successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

const deleteDepartment = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM departments WHERE department_id=?", [id]);
    res.json({ msg: "Department deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
