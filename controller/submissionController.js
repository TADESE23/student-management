const db = require("../db/dbConfig");
const fs = require("fs");
const path = require("path");

const SUBMISSION_DIR = path.resolve("uploads/submissions");
if (!fs.existsSync(SUBMISSION_DIR))
  fs.mkdirSync(SUBMISSION_DIR, { recursive: true });

// Create submission
const createSubmission = async (req, res) => {
  const { assignment_id, student_id } = req.body;
  const file_path = req.file
    ? path.join("uploads/submissions", req.file.filename)
    : null;

  try {
    await db.query(
      "INSERT INTO submissions (assignment_id, student_id, submission_date, file_path) VALUES (?, ?, NOW(), ?)",
      [assignment_id, student_id, file_path]
    );
    res.json({ msg: "Submission uploaded" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// List submissions
const listSubmissionsByAssignment = async (req, res) => {
  const { assignment_id } = req.params;
  try {
    const [subs] = await db.query(
      "SELECT * FROM submissions WHERE assignment_id = ?",
      [assignment_id]
    );
    res.json(subs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const gradeSubmission = async (req, res) => {
  const { submission_id } = req.params;
  const { points_earned } = req.body;
  if (points_earned == null)
    return res.status(400).json({ msg: "Points required" });
  try {
    await db.query(
      "UPDATE submissions SET points_earned=? WHERE submission_id=?",
      [points_earned, submission_id]
    );
    res.json({ msg: "Graded" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Delete
const deleteSubmission = async (req, res) => {
  const { id } = req.params;
  try {
    const [sub] = await db.query(
      "SELECT file_path FROM submissions WHERE submission_id=?",
      [id]
    );
    if (sub[0]?.file_path && fs.existsSync(path.resolve(sub[0].file_path)))
      fs.unlinkSync(path.resolve(sub[0].file_path));
    await db.query("DELETE FROM submissions WHERE submission_id=?", [id]);
    res.json({ msg: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Download / Preview
const downloadSubmissionFile = async (req, res) => {
  const { id } = req.params;
  try {
    const [sub] = await db.query(
      "SELECT file_path FROM submissions WHERE submission_id=?",
      [id]
    );
    if (!sub[0]?.file_path)
      return res.status(404).json({ msg: "File not found" });
    res.download(path.resolve(sub[0].file_path));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

const previewSubmissionFile = async (req, res) => {
  const { id } = req.params;
  try {
    const [sub] = await db.query(
      "SELECT file_path FROM submissions WHERE submission_id=?",
      [id]
    );
    if (!sub[0]?.file_path)
      return res.status(404).json({ msg: "File not found" });
    res.sendFile(path.resolve(sub[0].file_path));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  createSubmission,
  listSubmissionsByAssignment,
  gradeSubmission,
  deleteSubmission,
  downloadSubmissionFile,
  previewSubmissionFile,
};
