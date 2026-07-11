import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Uploader from "../../components/Uploader";
import { createSubmission } from "../../api/submissions";
import { useAuth } from "../../context/AuthContext";
import { listAssignments } from "../../api/assignments";

export default function SubmitAssignment() {
  const { assignmentId } = useParams();
  const { user_id } = useAuth();
  const nav = useNavigate();
  const [assignment, setAssignment] = useState(null);

  useEffect(() => {
    listAssignments({ assignment_id: assignmentId }) // if not supported, you can fetch all and filter
      .then(({ data }) => {
        const a = Array.isArray(data)
          ? data.find((x) => String(x.assignment_id) === String(assignmentId))
          : null;
        setAssignment(a || null);
      })
      .catch(() => setAssignment(null));
  }, [assignmentId]);

  const onSubmit = async (file_path) => {
    await createSubmission({
      assignment_id: assignmentId,
      student_id: user_id,
      file_path,
    });
    alert("Submitted!");
    nav("/student/assignments");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-xl font-semibold mb-3">
        Submit Assignment #{assignmentId}
      </h1>
      {assignment && (
        <div className="bg-white p-4 rounded shadow mb-4">
          <div className="font-semibold">{assignment.title}</div>
          <div className="text-sm text-gray-600">
            Due: {assignment.due_date}
          </div>
          <div className="text-sm">{assignment.description}</div>
        </div>
      )}
      <Uploader onSubmit={onSubmit} />
    </div>
  );
}
