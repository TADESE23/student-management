const db = require("../db/dbConfig");

// Fetch enrollments (for student or course)
const getEnrollments = async (req, res) => {
  const { student_id, course_id } = req.query;

  if (!student_id && !course_id) {
    return res.status(400).json({ msg: "student_id or course_id required" });
  }

  try {
    let query = "";
    let params = [];

    if (course_id) {
      query = `
        SELECT 
          e.enrollment_id,
          e.student_id,
          e.course_id,
          e.enrollment_date,
          e.enrollment_status,
          IFNULL(e.grade, 0) AS grade,
          e.grade_letter,
          CONCAT(s.first_name, ' ', s.last_name) AS name
        FROM enrollments e
        LEFT JOIN students s ON e.student_id = s.student_id
        WHERE e.course_id = ?
      `;
      params = [course_id];
    } else if (student_id) {
      query = `
        SELECT 
          e.enrollment_id,
          e.student_id,
          e.course_id,
          e.enrollment_date,
          e.enrollment_status,
          IFNULL(e.grade, 0) AS grade,
          e.grade_letter,
          CONCAT(s.first_name, ' ', s.last_name) AS name
        FROM enrollments e
        LEFT JOIN students s ON e.student_id = s.student_id
        WHERE e.student_id = ?
      `;
      params = [student_id];
    }

    const [enrollments] = await db.query(query, params);
    res.status(200).json(enrollments);
  } catch (err) {
    console.error("Error fetching enrollments:", err);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

// Update grades
const updateEnrollmentGrade = async (req, res) => {
  const { enrollment_id } = req.params;
  const { assignment_score, mid_exam, final_exam } = req.body;

  if (!enrollment_id)
    return res.status(400).json({ msg: "Enrollment ID is required" });

  try {
    const total =
      (assignment_score || 0) * 0.4 +
      (mid_exam || 0) * 0.3 +
      (final_exam || 0) * 0.3;

    // Note: grade_letter is a GENERATED column in MySQL — computed automatically from grade.
    // We only write assignment_score, mid_score, final_score and grade; never grade_letter.
    let letter = "-";
    if (total >= 90) letter = "A";
    else if (total >= 80) letter = "B";
    else if (total >= 70) letter = "C";
    else if (total >= 60) letter = "D";
    else letter = "F";

    await db.query(
      `UPDATE enrollments 
       SET assignment_score = ?, mid_score = ?, final_score = ?, grade = ?
       WHERE enrollment_id = ?`,
      [assignment_score, mid_exam, final_exam, total, enrollment_id]
    );

    res.json({ msg: "Grade updated", total, letter });
  } catch (err) {
    console.error("Error updating grade:", err.message);
    res.status(500).json({ msg: "Server error", error: err.message });
  }
};

module.exports = {
  getEnrollments,
  updateEnrollmentGrade,
};
