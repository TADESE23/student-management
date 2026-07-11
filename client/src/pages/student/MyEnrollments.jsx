import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function MyAssignments() {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAssignments() {
      try {
        setLoading(true);
        setError("");

        // Get user's enrollments first
        const enrollmentsResponse = await axios.get(
          `/api/enrollments?student_id=${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const enrollments = enrollmentsResponse.data || [];

        if (enrollments.length === 0) {
          setAssignments([]);
          return;
        }

        // Get unique course IDs from enrollments
        const uniqueCourseIds = [
          ...new Set(enrollments.map((e) => e.course_id)),
        ];

        // Fetch assignments for each course
        const assignmentPromises = uniqueCourseIds.map((courseId) =>
          axios.get(`/api/assignments?course_id=${courseId}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          })
        );

        const assignmentResponses = await Promise.all(assignmentPromises);

        // Combine all assignments
        const allAssignments = assignmentResponses.flatMap(
          (response) => response.data || []
        );
        setAssignments(allAssignments);
      } catch (err) {
        console.error("Error loading assignments:", err);
        setError(err.response?.data?.message || "Failed to load assignments");
      } finally {
        setLoading(false);
      }
    }

    if (user && user.id) {
      loadAssignments();
    } else {
      setError("User information not available");
      setLoading(false);
    }
  }, [user]);

  if (loading) {
    return (
      <div className="p-4">
        <h1 className="text-xl font-semibold mb-3">My Assignments</h1>
        <p>Loading assignments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <h1 className="text-xl font-semibold mb-3">My Assignments</h1>
        <div className="text-red-600 bg-red-100 p-3 rounded">{error}</div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">My Assignments</h1>
      {assignments.length === 0 ? (
        <p className="text-sm text-gray-600">No assignments yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded shadow">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 text-left">#</th>
                <th className="p-2 text-left">Course</th>
                <th className="p-2 text-left">Title</th>
                <th className="p-2 text-left">Due Date</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((assignment, index) => (
                <tr key={assignment.assignment_id} className="border-t">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{assignment.course_id}</td>
                  <td className="p-2">{assignment.title}</td>
                  <td className="p-2">
                    {assignment.due_date
                      ? new Date(assignment.due_date).toLocaleDateString()
                      : "No due date"}
                  </td>
                  <td className="p-2">
                    <Link
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                      to={`/student/assignments/${assignment.assignment_id}/submit`}
                    >
                      Submit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
