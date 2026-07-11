import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ role }) {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="flex gap-4">
        {role === "admin" && (
          <>
            <Link to="/students">Students</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/departments">Departments</Link>
            <Link to="/instructors">Instructors</Link>
          </>
        )}
        {role === "instructor" && (
          <>
            <Link to="/courses">Courses</Link>
            <Link to="/assignments">Assignments</Link>
          </>
        )}
        {role === "student" && (
          <>
            <Link to="/courses">Courses</Link>
            <Link to="/assignments">Assignments</Link>
          </>
        )}
      </div>
      {/*<button
       onClick={logout}
      className="bg-white/20 px-3 py-1 rounded hover:opacity-90"
      ></button>*/}
    </nav>
  );
}
