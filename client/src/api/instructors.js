import client from "./client";

export const listInstructors = () => client.get("/instructors");
export const createInstructor = (data) => client.post("/instructors", data);
export const updateInstructor = (id, data) =>
  client.put(`/instructors/${id}`, data);
export const deleteInstructor = (id) => client.delete(`/instructors/${id}`);
