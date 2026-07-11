import React from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/students"
        >
          Manage Students
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/instructors"
        >
          Manage Instructors
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/departments"
        >
          Manage Departments
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/assign-course"
        >
          Assign Instructors to Courses
        </Link>

        <Link className="bg-white p-4 rounded shadow block" to="/admin/courses">
          Manage Courses
        </Link>

        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/enrollments"
        >
          View Enrollments
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/admin/reset-passwords"
        >
          Reset User Passwords
        </Link>
      </div>
    </div>
  );
}
