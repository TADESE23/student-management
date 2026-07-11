import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function MyAssignments() {
  const { user } = useAuth();
  const user_id = user?.id;

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState({});
  const [success, setSuccess] = useState({});

  useEffect(() => {
    if (!user_id) return;

    async function loadAssignments() {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");
        if (!token) {
          setError("Authentication token not found.");
          return;
        }

        const enrollmentsResponse = await axios.get("/api/enrollments", {
          params: { student_id: user_id },
          headers: { Authorization: `Bearer ${token}` },
        });

        const enrollments = enrollmentsResponse.data || [];
        if (enrollments.length === 0) {
          setAssignments([]);
          return;
        }

        const uniqueCourseIds = [
          ...new Set(enrollments.map((e) => e.course_id)),
        ];
        const assignmentPromises = uniqueCourseIds.map((courseId) =>
          axios.get("/api/assignments", {
            params: { course_id: courseId },
            headers: { Authorization: `Bearer ${token}` },
          })
        );

        const assignmentResponses = await Promise.all(assignmentPromises);
        const allAssignments = assignmentResponses.flatMap(
          (res) => res.data || []
        );
        setAssignments(allAssignments);
      } catch (err) {
        console.error("Error loading assignments:", err);
        setError(err.response?.data?.message || "Failed to load assignments");
      } finally {
        setLoading(false);
      }
    }

    loadAssignments();
  }, [user_id]);

  const handleFileChange = (assignment_id, file) => {
    setSuccess((prev) => ({ ...prev, [assignment_id]: null }));
    setUploading((prev) => ({ ...prev, [assignment_id]: file }));
  };

  const handleSubmit = async (assignment) => {
    const file = uploading[assignment.assignment_id];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("student_id", user_id);
      formData.append("course_id", assignment.course_id);
      formData.append("file", file);

      await axios.post(
        `/api/assignments/${assignment.assignment_id}/submit`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setSuccess((prev) => ({
        ...prev,
        [assignment.assignment_id]: "Submitted successfully!",
      }));
    } catch (err) {
      console.error("Submission error:", err);
      setSuccess((prev) => ({
        ...prev,
        [assignment.assignment_id]: "Submission failed.",
      }));
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">My Assignments</h1>

      {loading ? (
        <p>Loading assignments...</p>
      ) : error ? (
        <div className="text-red-600 bg-red-100 p-3 rounded">{error}</div>
      ) : assignments.length === 0 ? (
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
                <th className="p-2 text-left">Upload</th>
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
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.png"
                      onChange={(e) =>
                        handleFileChange(
                          assignment.assignment_id,
                          e.target.files[0]
                        )
                      }
                    />
                  </td>
                  <td className="p-2">
                    <button
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                      onClick={() => handleSubmit(assignment)}
                    >
                      Submit
                    </button>
                    {success[assignment.assignment_id] && (
                      <div className="text-xs mt-1 text-green-600">
                        {success[assignment.assignment_id]}
                      </div>
                    )}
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
