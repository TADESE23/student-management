import client from "./client";

// Auth API calls
export const login = (payload) => client.post("/auth/login", payload);
export const register = (payload) => client.post("/auth/register", payload);

// List users (with optional role filter)
export const listUsers = (params = {}) => client.get("/users", { params });
