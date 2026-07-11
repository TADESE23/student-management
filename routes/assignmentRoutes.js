const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  downloadAssignmentFile,
  previewAssignmentFile,
} = require("../controller/assignmentController");

const router = express.Router();

const ASSIGNMENT_DIR = path.resolve("uploads/assignments");
if (!fs.existsSync(ASSIGNMENT_DIR))
  fs.mkdirSync(ASSIGNMENT_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, ASSIGNMENT_DIR),
  filename: (req, file, cb) =>
    cb(
      null,
      Date.now() +
        "-" +
        Math.round(Math.random() * 1e9) +
        path.extname(file.originalname)
    ),
});
const upload = multer({ storage });

// CRUD
router.post("/", upload.single("file"), createAssignment);
router.get("/", getAllAssignments); // ?course_id=
router.get("/:id", getAssignmentById);
router.put("/:id", upload.single("file"), updateAssignment);
router.delete("/:id", deleteAssignment);

// File handling
router.get("/:id/download", downloadAssignmentFile);
router.get("/:id/preview", previewAssignmentFile);

module.exports = router;
