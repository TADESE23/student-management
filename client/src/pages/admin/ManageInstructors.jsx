import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import {
  listInstructors,
  createInstructor,
  updateInstructor,
  deleteInstructor,
} from "../../api/instructors";
import { listUsers } from "../../api/users";

export default function ManageInstructors() {
  const [rows, setRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    user_id: "",
    first_name: "",
    last_name: "",
    email: "",
    title: "",
    department_id: "",
    hire_date: "",
    office_location: "",
    phone: "",
    bio: "",
  });

  const fetchRows = async () => {
    const { data } = await listInstructors();
    setRows(Array.isArray(data) ? data : []);
  };

  const fetchUsers = async () => {
    const { data } = await listUsers({ role: "instructor" });
    // ✅ ensure it's always an array
    setUsers(Array.isArray(data) ? data : data?.users || []);
  };

  useEffect(() => {
    fetchRows();
    fetchUsers();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.user_id) return alert("Please select a user");
    if (editingId) await updateInstructor(editingId, form);
    else await createInstructor(form);

    setEditingId(null);
    setForm({
      user_id: "",
      first_name: "",
      last_name: "",
      email: "",
      title: "",
      department_id: "",
      hire_date: "",
      office_location: "",
      phone: "",
      bio: "",
    });
    fetchRows();
  };

  const columns = [
    { key: "instructor_id", title: "#" },
    { key: "user_id", title: "User ID" },
    { key: "first_name", title: "First" },
    { key: "last_name", title: "Last" },
    { key: "email", title: "Email" },
    { key: "title", title: "Title" },
    { key: "department_id", title: "Dept" },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Manage Instructors</h1>

      <form
        onSubmit={onSubmit}
        className="bg-white p-4 rounded shadow grid md:grid-cols-3 gap-3"
      >
        <select
          name="user_id"
          className="border p-2 rounded"
          value={form.user_id}
          onChange={onChange}
        >
          <option value="">-- Select User --</option>
          {users.map((u) => (
            <option key={u.user_id} value={u.user_id}>
              {u.username}
            </option>
          ))}
        </select>

        <input
          name="first_name"
          placeholder="First Name"
          className="border p-2 rounded"
          value={form.first_name}
          onChange={onChange}
        />
        <input
          name="last_name"
          placeholder="Last Name"
          className="border p-2 rounded"
          value={form.last_name}
          onChange={onChange}
        />
        <input
          name="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={form.email}
          onChange={onChange}
        />
        <input
          name="title"
          placeholder="Title"
          className="border p-2 rounded"
          value={form.title}
          onChange={onChange}
        />
        <input
          name="department_id"
          placeholder="Department ID"
          className="border p-2 rounded"
          value={form.department_id}
          onChange={onChange}
        />
        <input
          type="date"
          name="hire_date"
          className="border p-2 rounded"
          value={form.hire_date}
          onChange={onChange}
        />
        <input
          name="office_location"
          placeholder="Office Location"
          className="border p-2 rounded"
          value={form.office_location}
          onChange={onChange}
        />
        <input
          name="phone"
          placeholder="Phone"
          className="border p-2 rounded"
          value={form.phone}
          onChange={onChange}
        />
        <textarea
          name="bio"
          placeholder="Bio"
          className="border p-2 rounded md:col-span-3"
          value={form.bio}
          onChange={onChange}
        />
        <div className="md:col-span-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Create"} Instructor
          </button>
        </div>
      </form>

      <Table
        columns={columns}
        data={rows}
        rowKey="instructor_id"
        actions={(r) => (
          <div className="flex gap-2">
            <button
              className="bg-yellow-400 px-2 py-1 rounded"
              onClick={() => {
                setEditingId(r.instructor_id);
                setForm({
                  user_id: r.user_id || "",
                  first_name: r.first_name || "",
                  last_name: r.last_name || "",
                  email: r.email || "",
                  title: r.title || "",
                  department_id: r.department_id || "",
                  hire_date: r.hire_date?.slice(0, 10) || "",
                  office_location: r.office_location || "",
                  phone: r.phone || "",
                  bio: r.bio || "",
                });
              }}
            >
              Edit
            </button>
            <button
              className="bg-red-600 text-white px-2 py-1 rounded"
              onClick={() => {
                if (window.confirm("Delete instructor?"))
                  deleteInstructor(r.instructor_id).then(fetchRows);
              }}
            >
              Delete
            </button>
          </div>
        )}
      />
    </div>
  );
}
