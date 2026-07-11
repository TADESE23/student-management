import React from "react";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Student Dashboard</h1>

      {/* Links for different pages */}
      <div className="grid md:grid-cols-2 gap-4">
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/student/enrollments"
        >
          My Enrollments
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/student/assignments"
        >
          My Assignments
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/student/grades"
        >
          My Grades
        </Link>
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/change-password"
        >
          Change Password
        </Link>
      </div>
    </div>
  );
}
