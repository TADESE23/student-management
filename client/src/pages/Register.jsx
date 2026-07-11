import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    role: "student",
  });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [touched, setTouched] = useState({});

  const DEFAULT_PASSWORD = "Password123"; // Default password for new users

  // Validate each field
  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "username":
        if (!value) error = "Username is required";
        else if (!/^[a-zA-Z]+$/.test(value))
          error = "Username must contain only letters";
        else if (value.length < 3)
          error = "Username must be at least 3 characters";
        break;
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Please enter a valid email address";
        break;
      default:
        break;
    }
    return error;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (touched[name]) {
      setErrors({ ...errors, [name]: validateField(name, value) });
    }
  };

  const onBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validateField(name, value) });
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      if (key !== "role") {
        const error = validateField(key, form[key]);
        if (error) newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      username: true,
      email: true,
    });

    if (!validateForm()) {
      setMsg("Please fix the errors in the form");
      return;
    }

    try {
      const submitData = {
        ...form,
        password: DEFAULT_PASSWORD, // set default password
      };
      const res = await API.post("/auth/register", submitData);
      setMsg(
        `User registered successfully. Default password: ${DEFAULT_PASSWORD}`
      );

      // Clear form
      setForm({
        username: "",
        email: "",
        role: "student",
      });
      setErrors({});
      setTouched({});

      // Optional: redirect to login after registration
      navigate("/login");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Register</h1>

      {msg && (
        <div
          className={`p-2 mb-3 ${
            msg.includes("failed")
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {msg}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <input
          name="username"
          placeholder="Username"
          className={`border p-2 rounded w-full ${
            errors.username ? "border-red-500" : ""
          }`}
          value={form.username}
          onChange={onChange}
          onBlur={onBlur}
        />
        {errors.username && (
          <p className="text-red-500 text-sm">{errors.username}</p>
        )}

        <input
          name="email"
          type="email"
          placeholder="Email"
          className={`border p-2 rounded w-full ${
            errors.email ? "border-red-500" : ""
          }`}
          value={form.email}
          onChange={onChange}
          onBlur={onBlur}
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <select
          name="role"
          className="border p-2 rounded w-full"
          value={form.role}
          onChange={onChange}
        >
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700 transition-colors"
        >
          Register
        </button>
      </form>
    </div>
  );
}
