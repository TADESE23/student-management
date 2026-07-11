const db = require("../db/dbConfig");
const fs = require("fs");
const path = require("path");

// Ensure uploads folder exists
const ASSIGNMENT_DIR = path.resolve("uploads/assignments");
if (!fs.existsSync(ASSIGNMENT_DIR))
  fs.mkdirSync(ASSIGNMENT_DIR, { recursive: true });

// ========================
// Create Assignment
// ========================
const createAssignment = async (req, res) => {
  const { course_id, title, description, due_date, max_points, weight } =
    req.body;
  const file_path = req.file
    ? path.join("uploads/assignments", req.file.filename)
    : null;

  try {
    await db.query(
      `INSERT INTO assignments (course_id, title, description, due_date, max_points, weight, file_path)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [course_id, title, description, due_date, max_points, weight, file_path]
    );
    res.json({ msg: "Assignment created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ========================
// List All Assignments for Course
// ========================
const getAllAssignments = async (req, res) => {
  const { course_id } = req.query;
  try {
    const [assignments] = await db.query(
      "SELECT * FROM assignments WHERE course_id = ?",
      [course_id]
    );
    res.json(assignments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ========================
// Get Assignment by ID
// ========================
const getAssignmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const [assignment] = await db.query(
      "SELECT * FROM assignments WHERE assignment_id = ?",
      [id]
    );
    if (!assignment[0]) return res.status(404).json({ msg: "Not found" });
    res.json(assignment[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ========================
// Update Assignment
// ========================
const updateAssignment = async (req, res) => {
  const { id } = req.params;
  const { title, description, due_date, max_points, weight } = req.body;
  const file_path = req.file
    ? path.join("uploads/assignments", req.file.filename)
    : null;

  try {
    if (file_path) {
      // Delete old file
      const [old] = await db.query(
        "SELECT file_path FROM assignments WHERE assignment_id = ?",
        [id]
      );
      if (old[0]?.file_path) {
        const oldFile = path.resolve(old[0].file_path);
        if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      }
    }

    await db.query(
      `UPDATE assignments SET title=?, description=?, due_date=?, max_points=?, weight=?${
        file_path ? ", file_path=?" : ""
      } WHERE assignment_id=?`,
      file_path
        ? [title, description, due_date, max_points, weight, file_path, id]
        : [title, description, due_date, max_points, weight, id]
    );
    res.json({ msg: "Assignment updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ========================
// Delete Assignment
// ========================
const deleteAssignment = async (req, res) => {
  const { id } = req.params;
  try {
    const [assignment] = await db.query(
      "SELECT file_path FROM assignments WHERE assignment_id = ?",
      [id]
    );
    if (assignment[0]?.file_path) {
      const filePath = path.resolve(assignment[0].file_path);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await db.query("DELETE FROM assignments WHERE assignment_id = ?", [id]);
    res.json({ msg: "Assignment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ========================
// Download / Preview Assignment File
// ========================
const downloadAssignmentFile = async (req, res) => {
  const { id } = req.params;
  try {
    const [assignment] = await db.query(
      "SELECT file_path FROM assignments WHERE assignment_id = ?",
      [id]
    );
    if (!assignment[0]?.file_path)
      return res.status(404).json({ msg: "File not found" });
    res.download(path.resolve(assignment[0].file_path));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const previewAssignmentFile = async (req, res) => {
  const { id } = req.params;
  try {
    const [assignment] = await db.query(
      "SELECT file_path FROM assignments WHERE assignment_id = ?",
      [id]
    );
    if (!assignment[0]?.file_path)
      return res.status(404).json({ msg: "File not found" });
    res.sendFile(path.resolve(assignment[0].file_path));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  downloadAssignmentFile,
  previewAssignmentFile,
};
