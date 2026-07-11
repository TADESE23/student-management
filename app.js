require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const submissionRoutes = require("./routes/submissionRoutes");
const usersRouter = require("./routes/userRoutes");
// Routes
const resetPasswordRoutes = require("./routes/resetPasswordRoutes");
const changePasswordRoutes = require("./routes/changePasswordRoutes");

const instructorRoutes = require("./routes/instructorRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");

const app = express();
app.use(cors());
app.use(express.json());
// Serve assignment & submission uploads
app.use("/api/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/reset-password", resetPasswordRoutes);
app.use("/api/change-password", changePasswordRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/users", usersRouter);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/instructors", instructorRoutes);
app.use("/api/departments", departmentRoutes);

app.listen(5500, () => console.log("Server running on port 5500"));
