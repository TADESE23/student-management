import React, { useEffect, useState } from "react";
import {
  listCourses,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../../api/courses";

export default function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    course_code: "",
    course_name: "",
    description: "",
    credits: "",
    department_id: "",
    instructor_id: "",
    semester: "Fall",
    year: new Date().getFullYear(),
    capacity: "",
    prerequisites: "",
  });
  const [editing, setEditing] = useState(null);

  // Load courses on mount
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await listCourses();
      setCourses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateCourse(editing, form);
      } else {
        await createCourse(form);
      }
      setForm({
        course_code: "",
        course_name: "",
        description: "",
        credits: "",
        department_id: "",
        instructor_id: "",
        semester: "Fall",
        year: new Date().getFullYear(),
        capacity: "",
        prerequisites: "",
      });
      setEditing(null);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (course) => {
    setForm(course);
    setEditing(course.course_id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await deleteCourse(id);
        fetchCourses();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h1>Manage Courses</h1>

      {/* Course Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="course_code"
          placeholder="Course Code"
          value={form.course_code}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="course_name"
          placeholder="Course Name"
          value={form.course_name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <input
          type="number"
          name="credits"
          placeholder="Credits"
          value={form.credits}
          onChange={handleChange}
        />
        <input
          type="number"
          name="department_id"
          placeholder="Department ID"
          value={form.department_id}
          onChange={handleChange}
        />
        <input
          type="number"
          name="instructor_id"
          placeholder="Instructor ID"
          value={form.instructor_id}
          onChange={handleChange}
        />
        <select name="semester" value={form.semester} onChange={handleChange}>
          <option value="Fall">Fall</option>
          <option value="Spring">Spring</option>
          <option value="Summer">Summer</option>
        </select>
        <input
          type="number"
          name="year"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
        />
        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          value={form.capacity}
          onChange={handleChange}
        />
        <input
          type="text"
          name="prerequisites"
          placeholder="Prerequisites"
          value={form.prerequisites}
          onChange={handleChange}
        />

        <button type="submit">
          {editing ? "Update Course" : "Create Course"}
        </button>
      </form>

      {/* Course Table */}
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Dept</th>
            <th>Instructor</th>
            <th>Credits</th>
            <th>Semester</th>
            <th>Year</th>
            <th>Capacity</th>
            <th>Prerequisites</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.course_id}>
              <td>{c.course_code}</td>
              <td>{c.course_name}</td>
              <td>{c.department_name}</td>
              <td>{c.instructor_name || "Unassigned"}</td>
              <td>{c.credits}</td>
              <td>{c.semester}</td>
              <td>{c.year}</td>
              <td>{c.capacity}</td>
              <td>{c.prerequisites}</td>
              <td>
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button onClick={() => handleDelete(c.course_id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
