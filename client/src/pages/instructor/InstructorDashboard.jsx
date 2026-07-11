import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Layout from "../../components/Layout"; // Adjust path if needed

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const instructorId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_API || "http://localhost:5500"}/api/courses`
        );
        const assignedCourses = data.filter(
          (c) => c.instructor_id === Number(instructorId)
        );
        setCourses(assignedCourses);
      } catch (err) {
        console.error(err);
        alert("Failed to load courses.");
      }
    };
    loadCourses();
  }, [instructorId]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">My Courses</h1>

        {courses.length === 0 ? (
          <p className="text-sm text-gray-600">
            No courses assigned to you yet.
          </p>
        ) : (
          <table className="w-full bg-white rounded shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Course Code</th>
                <th className="p-2">Course Name</th>
                <th className="p-2">Credits</th>
                <th className="p-2">Capacity</th>
                <th className="p-2">Workspace</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.course_id} className="border-t text-center">
                  <td className="p-2">{c.course_code}</td>
                  <td className="p-2">{c.course_name}</td>
                  <td className="p-2">{c.credits}</td>
                  <td className="p-2">{c.capacity}</td>
                  <td className="p-2">
                    <button
                      onClick={() =>
                        navigate(`/instructor/courses/${c.course_id}`)
                      }
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                    >
                      Open Workspace
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <Link
          className="bg-white p-4 rounded shadow block"
          to="/change-password"
        >
          Change Password
        </Link>
      </div>
    </Layout>
  );
}
