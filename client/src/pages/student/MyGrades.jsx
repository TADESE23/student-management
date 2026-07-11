import React, { useEffect, useState } from "react";
import { listEnrollments } from "../../api/enrollments";
import { useAuth } from "../../context/AuthContext";

export default function MyGrades() {
  const { user } = useAuth();
  const user_id = user?.id;

  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user_id) return;

    async function fetchGrades() {
      try {
        setLoading(true);
        setError("");

        console.log("Fetching grades for user_id:", user_id);
        const response = await listEnrollments({ student_id: user_id });
        console.log("Grades response:", response);

        const data = response?.data;
        if (!Array.isArray(data)) {
          setError("Unexpected response format.");
          return;
        }

        setRows(data);
      } catch (err) {
        console.error("Error fetching grades:", err);
        setError(err.response?.data?.message || "Failed to load grades.");
      } finally {
        setLoading(false);
      }
    }

    fetchGrades();
  }, [user_id]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-3">My Grades</h1>

      {loading ? (
        <p>Loading grades...</p>
      ) : error ? (
        <div className="text-red-600 bg-red-100 p-3 rounded">{error}</div>
      ) : rows.length === 0 ? (
        <p className="text-sm text-gray-600">
          No grades found for your account.
        </p>
      ) : (
        <table className="w-full bg-white rounded shadow">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Course</th>
              <th className="p-2">Grade (0-100)</th>
              <th className="p-2">Letter</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.enrollment_id} className="border-t">
                <td className="p-2">{r.course_id}</td>
                <td className="p-2">{r.grade ?? "-"}</td>
                <td className="p-2">{r.grade_letter ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
