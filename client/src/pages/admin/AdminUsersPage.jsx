import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminResetPasswordButton from "./AdminResetPasswordButton";

export default function AdminUsersPage() {
  const [students, setStudents] = useState([]);
  const [instructors, setInstructors] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Fetch students
        const studentsRes = await axios.get(
          "http://localhost:5500/api/users?role=student",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        // Fetch instructors from /api/instructors
        const instructorsRes = await axios.get(
          "http://localhost:5500/api/instructors",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        // Normalize responses
        setStudents(Array.isArray(studentsRes.data) ? studentsRes.data : []);
        setInstructors(
          Array.isArray(instructorsRes.data) ? instructorsRes.data : []
        );
      } catch (err) {
        console.error("Failed to fetch users:", err);
        alert("Failed to fetch users.");
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      {/* Students */}
      <h2 className="text-xl font-bold mb-3">Students</h2>
      {students.length === 0 && <p>No students found.</p>}
      {students.map((student) => (
        <div
          key={student.user_id}
          className="flex justify-between items-center border p-2 mb-1 rounded"
        >
          <span>{student.username}</span>
          <AdminResetPasswordButton userId={student.user_id} />
        </div>
      ))}

      {/* Instructors */}
      <h2 className="text-xl font-bold mt-6 mb-3">Instructors</h2>
      {instructors.length === 0 && <p>No instructors found.</p>}
      {instructors.map((instructor) => (
        <div
          key={instructor.user_id}
          className="flex justify-between items-center border p-2 mb-1 rounded"
        >
          <span>
            {instructor.username}{" "}
            {instructor.department_name
              ? `(${instructor.department_name})`
              : ""}
          </span>
          <AdminResetPasswordButton userId={instructor.user_id} />
        </div>
      ))}
    </div>
  );
}
