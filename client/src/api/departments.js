import client from "./client";

export const listDepartments = () => client.get("/departments");
export const createDepartment = (data) => client.post("/departments", data);
export const updateDepartment = (id, data) =>
  client.put(`/departments/${id}`, data);
export const deleteDepartment = (id) => client.delete(`/departments/${id}`);
