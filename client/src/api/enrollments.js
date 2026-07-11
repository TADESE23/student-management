import client from "./client";

// Get enrollments
export const listEnrollments = (params) =>
  client.get("/enrollments", { params }); // ?course_id=... OR ?student_id=...

// Update grade
export const updateEnrollmentGrade = (enrollment_id, data) =>
  client.put(`/enrollments/${enrollment_id}/grade`, data);
// data = { assignment_score, mid_score, final_score }
