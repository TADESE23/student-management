const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const {
  createSubmission,
  listSubmissionsByAssignment,
  gradeSubmission,
  deleteSubmission,
  downloadSubmissionFile,
  previewSubmissionFile,
} = require("../controller/submissionController");

const router = express.Router();

const SUBMISSION_DIR = path.resolve("uploads/submissions");
if (!fs.existsSync(SUBMISSION_DIR))
  fs.mkdirSync(SUBMISSION_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, SUBMISSION_DIR),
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

// CRUD + files
router.post("/", upload.single("file"), createSubmission);
router.get("/assignment/:assignment_id", listSubmissionsByAssignment);
router.put("/:submission_id/grade", gradeSubmission);
router.delete("/:id", deleteSubmission);
router.get("/:id/download", downloadSubmissionFile);
router.get("/:id/preview", previewSubmissionFile);

module.exports = router;
