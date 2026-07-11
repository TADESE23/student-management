import React, { useEffect, useState } from "react";
import { listCourses, assignInstructor } from "../../api/courses";
import { listInstructors } from "../../api/instructors";

export default function AssignCourse() {
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedInstructor, setSelectedInstructor] = useState("");

  useEffect(() => {
    Promise.all([listCourses(), listInstructors()]).then(([c, i]) => {
      setCourses(c.data || []);
      setInstructors(i.data || []);
    });
  }, []);

  const onAssign = async (e) => {
    e.preventDefault();
    if (!selectedCourse || !selectedInstructor) return;
    try {
      await assignInstructor(selectedCourse, {
        instructor_id: selectedInstructor,
      });
      alert("Instructor assigned successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to assign instructor");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Assign Instructor to Course</h1>
      <form
        onSubmit={onAssign}
        className="bg-white p-4 rounded shadow grid md:grid-cols-3 gap-3"
      >
        <select
          className="border p-2 rounded"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="">Select Course</option>
          {courses.map((c) => (
            <option key={c.course_id} value={c.course_id}>
              {c.course_code} — {c.course_name}
            </option>
          ))}
        </select>
        <select
          className="border p-2 rounded"
          value={selectedInstructor}
          onChange={(e) => setSelectedInstructor(e.target.value)}
        >
          <option value="">Select Instructor</option>
          {instructors.map((i) => (
            <option key={i.instructor_id} value={i.instructor_id}>
              {i.first_name} {i.last_name}
            </option>
          ))}
        </select>
        <div className="md:col-span-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Assign
          </button>
        </div>
      </form>
    </div>
  );
}
