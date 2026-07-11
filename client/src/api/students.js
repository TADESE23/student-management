import client from "./client";

export const listStudents = () => client.get("/students");
export const getStudent = (id) => client.get(`/students/${id}`);
export const createStudent = (data) => client.post("/students", data);
export const updateStudent = (id, data) => client.put(`/students/${id}`, data);
export const deleteStudent = (id) => client.delete(`/students/${id}`);
