import client from "./client";

export const listAssignments = (params) =>
  client.get("/assignments", { params }); // ?course_id=...
export const createAssignment = (data) => client.post("/assignments", data);
