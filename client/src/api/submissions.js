import client from "./client";

// List submissions for a specific assignment
export const listSubmissions = ({ assignment_id }) => {
  if (!assignment_id) throw new Error("assignment_id is required");
  return client.get(`/submissions/assignment/${assignment_id}`);
};

// Create a submission (student)
export const createSubmission = (data) => client.post("/submissions", data); // { assignment_id, student_id, file }

// Grade a submission
export const gradeSubmission = (id, data) =>
  client.put(`/submissions/${id}/grade`, data); // { points_earned }
