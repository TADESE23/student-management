import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { role, username, logout } = useAuth();
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex items-center justify-between">
        <div className="flex gap-4">
          <Link to="/">Home</Link>
          {role === "admin" && (
            <>
              <Link to="/admin/students">Students</Link>
              <Link to="/admin/instructors">Instructors</Link>
              <Link to="/admin/departments">Departments</Link>
              <Link to="/admin/assign-course">Assign Course</Link>
            </>
          )}
          {role === "instructor" && (
            <>
              <Link to="/instructor">My Dashboard</Link>
            </>
          )}
          {role === "student" && (
            <>
              <Link to="/student">My Dashboard</Link>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          {username && <span className="opacity-90">Hi, {username}</span>}
          <button className="bg-white/20 px-3 py-1 rounded" onClick={logout}>
            logout
          </button>
        </div>
      </nav>
      <div className="p-4">{children}</div>
    </div>
  );
}
