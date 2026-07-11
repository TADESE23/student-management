// src/pages/admin/AdminEnrollments.jsx
import React, { useEffect, useState } from "react";
import { listEnrollments } from "../../api/enrollments";
import { listCourses } from "../../api/courses";

export default function AdminEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [filters, setFilters] = useState({ course_id: "", student_id: "" });
  const [loading, setLoading] = useState(false);

  // Fetch courses for filter dropdown
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await listCourses();
        setCourses(data);
      } catch (err) {
        console.error("Error loading courses:", err);
      }
    };
    fetchCourses();
  }, []);

  // Fetch enrollments
  const fetchEnrollments = async () => {
    setLoading(true);
    try {
      // Only send filters that have values
      const params = {};
      if (filters.course_id) params.course_id = filters.course_id;
      if (filters.student_id) params.student_id = filters.student_id;

      const { data } = await listEnrollments(params);
      setEnrollments(data);
    } catch (err) {
      console.error("Error loading enrollments:", err);
      setEnrollments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [filters]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Export CSV without file-saver
  const exportCSV = () => {
    if (!enrollments.length) return;

    const headers = [
      "Enrollment ID",
      "Student Name",
      "Course ID",
      "Enrollment Date",
      "Status",
      "Grade",
      "Grade Letter",
    ];

    const rows = enrollments.map((e) => [
      e.enrollment_id,
      e.name,
      e.course_id,
      e.enrollment_date,
      e.enrollment_status,
      e.grade,
      e.grade_letter,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");

    // Create a downloadable link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "enrollments.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Enrollments</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <select
          name="course_id"
          value={filters.course_id}
          onChange={handleFilterChange}
          className="border p-2 rounded"
        >
          <option value="">All Courses</option>
          {courses.map((course) => (
            <option key={course.course_id} value={course.course_id}>
              {course.course_name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="student_id"
          value={filters.student_id}
          onChange={handleFilterChange}
          placeholder="Filter by student ID"
          className="border p-2 rounded"
        />

        <button
          onClick={exportCSV}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Export CSV
        </button>
      </div>

      {/* Enrollment Table */}
      {loading ? (
        <p>Loading enrollments...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Enrollment ID</th>
                <th className="border p-2">Student Name</th>
                <th className="border p-2">Course ID</th>
                <th className="border p-2">Enrollment Date</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Grade</th>
                <th className="border p-2">Grade Letter</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((e) => (
                <tr key={e.enrollment_id} className="text-center">
                  <td className="border p-2">{e.enrollment_id}</td>
                  <td className="border p-2">{e.name}</td>
                  <td className="border p-2">{e.course_id}</td>
                  <td className="border p-2">{e.enrollment_date}</td>
                  <td className="border p-2">{e.enrollment_status}</td>
                  <td className="border p-2">{e.grade}</td>
                  <td className="border p-2">{e.grade_letter}</td>
                </tr>
              ))}
              {enrollments.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-4">
                    No enrollments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
