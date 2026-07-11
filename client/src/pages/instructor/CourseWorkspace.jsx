import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getCourse, listEnrolledStudents } from "../../api/courses";
import { listAssignments, createAssignment } from "../../api/assignments";
import { listSubmissions, gradeSubmission } from "../../api/submissions";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function CourseWorkspace() {
  const { id } = useParams();
  const { role, user } = useAuth();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [students, setStudents] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState("");
  const [grades, setGrades] = useState({});

  const [form, setForm] = useState({
    title: "",
    description: "",
    due_date: "",
    max_points: "",
    weight: "",
    file: null,
  });

  useEffect(() => {
    if (!user || role !== "instructor") return;

    const loadData = async () => {
      try {
        const { data: courseData } = await getCourse(id);
        setCourse(courseData);

        const { data: assignmentData } = await listAssignments({
          course_id: id,
        });
        setAssignments(assignmentData || []);

        const { data: studentData } = await listEnrolledStudents(id);
        setStudents(studentData || []);
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, [id, user, role]);

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((k) => form[k] && formData.append(k, form[k]));
    formData.append("course_id", id);
    try {
      await createAssignment(formData);
      setForm({
        title: "",
        description: "",
        due_date: "",
        max_points: "",
        weight: "",
        file: null,
      });
      const { data } = await listAssignments({ course_id: id });
      setAssignments(data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to create assignment");
    }
  };

  const handleSelectAssignment = async (assignmentId) => {
    setSelectedAssignmentId(assignmentId);
    try {
      const { data } = await listSubmissions({ assignment_id: assignmentId });
      setSubmissions(data || []);

      const initialGrades = {};
      data.forEach((sub) => {
        initialGrades[sub.student_id] = {
          score: sub.score || "",
          feedback: sub.feedback || "",
        };
      });
      setGrades(initialGrades);
    } catch (err) {
      console.error(err);
      alert("Failed to load submissions");
    }
  };

  const handleGradeChange = (studentId, field, value) => {
    setGrades((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], [field]: value },
    }));
  };

  const handleGradeSubmission = async (studentId) => {
    const { score, feedback } = grades[studentId];
    const submission = submissions.find((s) => s.student_id === studentId);
    if (!submission) return;
    try {
      await gradeSubmission(submission.submission_id, { score, feedback });
      const { data } = await listSubmissions({
        assignment_id: selectedAssignmentId,
      });
      setSubmissions(data || []);
      alert("Grade updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to update grade");
    }
  };

  const calculateFinalGrade = (student) => {
    let assignmentTotal = 0;
    let assignmentWeight = 0;
    assignments.forEach((a) => {
      const sub = submissions.find(
        (s) =>
          s.assignment_id === a.assignment_id &&
          s.student_id === student.student_id
      );
      if (sub) {
        assignmentTotal += (sub.score || 0) * (a.weight / 100);
        assignmentWeight += a.weight;
      }
    });
    const mid = student.mid_exam || 0;
    const finalExam = student.final_exam || 0;
    return Math.round(
      assignmentTotal * (50 / (assignmentWeight || 1)) +
        mid * 0.2 +
        finalExam * 0.3
    );
  };

  const exportGradesCSV = () => {
    const header = ["Student Name", "Mid Exam", "Final Exam", "Final Grade"];
    const rows = students.map((s) => [
      s.name,
      s.mid_exam || 0,
      s.final_exam || 0,
      calculateFinalGrade(s),
    ]);
    const csvContent = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${course?.course_code}_grades.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const assignmentStats = assignments.map((a) => {
    const subs = submissions.filter((s) => s.assignment_id === a.assignment_id);
    const gradedSubs = subs.filter((s) => s.score != null);
    const pendingSubs = subs.length - gradedSubs.length;
    const avgScore = gradedSubs.length
      ? (
          gradedSubs.reduce((sum, s) => sum + s.score, 0) / gradedSubs.length
        ).toFixed(2)
      : 0;
    return {
      title: a.title,
      totalSubs: subs.length,
      pendingSubs,
      avgScore: Number(avgScore),
    };
  });

  const barData = assignmentStats.map((a) => ({
    name: a.title,
    avgScore: a.avgScore,
  }));

  const gradeDistribution = [0, 0, 0, 0, 0];
  students.forEach((s) => {
    const g = calculateFinalGrade(s);
    if (g >= 90) gradeDistribution[0]++;
    else if (g >= 80) gradeDistribution[1]++;
    else if (g >= 70) gradeDistribution[2]++;
    else if (g >= 60) gradeDistribution[3]++;
    else gradeDistribution[4]++;
  });

  const pieData = [
    { name: "A (90+)", value: gradeDistribution[0] },
    { name: "B (80-89)", value: gradeDistribution[1] },
    { name: "C (70-79)", value: gradeDistribution[2] },
    { name: "D (60-69)", value: gradeDistribution[3] },
    { name: "F (<60)", value: gradeDistribution[4] },
  ];
  const COLORS = ["#4caf50", "#2196f3", "#ff9800", "#ff5722", "#f44336"];

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/instructor")}
        className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-2xl font-bold">Course Workspace</h1>
      {course && (
        <div className="bg-white p-4 rounded shadow font-semibold">
          {course.course_code} — {course.course_name}
        </div>
      )}

      {/* Assignment Creation */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2">Create Assignment</h2>
        <form
          onSubmit={handleCreateAssignment}
          className="grid md:grid-cols-3 gap-3"
        >
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="datetime-local"
            value={form.due_date}
            onChange={(e) => setForm({ ...form, due_date: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Max Points"
            value={form.max_points}
            onChange={(e) => setForm({ ...form, max_points: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Weight %"
            value={form.weight}
            onChange={(e) => setForm({ ...form, weight: e.target.value })}
            className="border p-2 rounded"
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border p-2 rounded md:col-span-3"
          />
          <input
            type="file"
            onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
            className="border p-2 rounded md:col-span-3"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded md:col-span-3">
            Create
          </button>
        </form>
      </div>

      {/* Assignment Selection */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2">Assignments</h2>
        <div className="flex flex-wrap gap-2">
          {assignments.map((a) => (
            <button
              key={a.assignment_id}
              onClick={() => handleSelectAssignment(a.assignment_id)}
              className={`px-3 py-1 rounded border ${
                selectedAssignmentId === a.assignment_id
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100"
              }`}
            >
              {a.title}
            </button>
          ))}
        </div>

        {/* ✅ Uploaded Assignment Files */}
        <div className="mt-4">
          {assignments.map((a) => (
            <div key={a.assignment_id} className="border rounded p-2 mb-2">
              <p className="font-semibold">{a.title}</p>
              {a.file_url ? (
                <a
                  href={a.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  Download File
                </a>
              ) : (
                <span className="text-gray-500">No file uploaded</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Grade Submission & Student Grades */}
      {selectedAssignmentId && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">
            Grade Submissions & Student Scores
          </h2>
          <table className="w-full text-center">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Student</th>
                <th className="p-2">Mid Exam</th>
                <th className="p-2">Final Exam</th>
                <th className="p-2">Assignment Score</th>
                <th className="p-2">Total Grade</th>
                <th className="p-2">Letter Grade</th>
                <th className="p-2">Feedback</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const submission = submissions.find(
                  (sub) => sub.student_id === s.student_id
                );

                const totalGrade =
                  (parseFloat(
                    grades[s.student_id]?.mid_exam || s.mid_exam || 0
                  ) || 0) *
                    0.2 +
                  (parseFloat(
                    grades[s.student_id]?.final_exam || s.final_exam || 0
                  ) || 0) *
                    0.3 +
                  (parseFloat(
                    grades[s.student_id]?.score || submission?.score || 0
                  ) || 0) *
                    0.5;

                const letterGrade =
                  totalGrade >= 90
                    ? "A"
                    : totalGrade >= 80
                    ? "B"
                    : totalGrade >= 70
                    ? "C"
                    : totalGrade >= 60
                    ? "D"
                    : "F";

                return (
                  <tr key={s.student_id} className="border-t">
                    <td className="p-2">{s.name}</td>
                    <td className="p-2">
                      <input
                        type="number"
                        className="border p-1 rounded w-20"
                        value={
                          grades[s.student_id]?.mid_exam || s.mid_exam || ""
                        }
                        onChange={(e) =>
                          setGrades((prev) => ({
                            ...prev,
                            [s.student_id]: {
                              ...prev[s.student_id],
                              mid_exam: e.target.value,
                            },
                          }))
                        }
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        className="border p-1 rounded w-20"
                        value={
                          grades[s.student_id]?.final_exam || s.final_exam || ""
                        }
                        onChange={(e) =>
                          setGrades((prev) => ({
                            ...prev,
                            [s.student_id]: {
                              ...prev[s.student_id],
                              final_exam: e.target.value,
                            },
                          }))
                        }
                      />
                    </td>
                    <td className="p-2">
                      <input
                        type="number"
                        className="border p-1 rounded w-20"
                        value={grades[s.student_id]?.score || ""}
                        onChange={(e) =>
                          setGrades((prev) => ({
                            ...prev,
                            [s.student_id]: {
                              ...prev[s.student_id],
                              score: e.target.value,
                            },
                          }))
                        }
                        disabled={!submission}
                      />
                    </td>
                    <td className="p-2">{totalGrade.toFixed(2)}</td>
                    <td className="p-2">{letterGrade}</td>
                    <td className="p-2">
                      <input
                        type="text"
                        className="border p-1 rounded w-full"
                        value={grades[s.student_id]?.feedback || ""}
                        onChange={(e) =>
                          setGrades((prev) => ({
                            ...prev,
                            [s.student_id]: {
                              ...prev[s.student_id],
                              feedback: e.target.value,
                            },
                          }))
                        }
                        disabled={!submission}
                      />
                    </td>
                    <td className="p-2">
                      <button
                        className="bg-green-600 text-white px-3 py-1 rounded"
                        onClick={async () => {
                          try {
                            await axios.put(
                              `${
                                process.env.REACT_APP_API ||
                                "http://localhost:5500"
                              }/api/enrollments/${s.enrollment_id}/grade`,
                              {
                                mid_exam:
                                  grades[s.student_id]?.mid_exam || s.mid_exam,
                                final_exam:
                                  grades[s.student_id]?.final_exam ||
                                  s.final_exam,
                              }
                            );
                            if (submission) {
                              await axios.put(
                                `${
                                  process.env.REACT_APP_API ||
                                  "http://localhost:5500"
                                }/api/submissions/${
                                  submission.submission_id
                                }/grade`,
                                {
                                  score:
                                    grades[s.student_id]?.score ||
                                    submission.score,
                                  feedback:
                                    grades[s.student_id]?.feedback ||
                                    submission.feedback,
                                }
                              );
                            }
                            alert("Grades updated successfully!");
                          } catch (err) {
                            console.error(err);
                            alert("Failed to update grades");
                          }
                        }}
                      >
                        Save
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Assignment Stats & Charts */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2">Assignment Stats</h2>
        <table className="w-full text-center mb-4">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Assignment</th>
              <th className="p-2">Total Submissions</th>
              <th className="p-2">Pending</th>
              <th className="p-2">Average Score</th>
            </tr>
          </thead>
          <tbody>
            {assignmentStats.map((s) => (
              <tr key={s.title} className="border-t">
                <td className="p-2">{s.title}</td>
                <td className="p-2">{s.totalSubs}</td>
                <td className="p-2">{s.pendingSubs}</td>
                <td className="p-2">{s.avgScore}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Average Score per Assignment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgScore" fill="#2196f3" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-2">Final Grade Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <button
        onClick={exportGradesCSV}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Export Grades CSV
      </button>
    </div>
  );
}
