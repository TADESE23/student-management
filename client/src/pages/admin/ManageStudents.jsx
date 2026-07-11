import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import {
  listStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../../api/students";
import { listUsers } from "../../api/users";

export default function ManageStudents() {
  const [rows, setRows] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    user_id: "",
    first_name: "",
    last_name: "",
    email: "",
    date_of_birth: "",
    gender: "Male",
    phone: "",
    address: "",
    department_id: "",
    enrollment_date: "",
    graduation_date: "",
  });

  // Fetch students
  const fetchRows = async () => {
    const { data } = await listStudents();
    setRows(data);
  };

  // Fetch users with role "student"
  const fetchUsers = async () => {
    const { data } = await listUsers({ role: "student" });
    setUsers(data);
  };

  useEffect(() => {
    fetchRows();
    fetchUsers();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.user_id) return alert("Please select a user");
    if (editingId) await updateStudent(editingId, form);
    else await createStudent(form);

    setEditingId(null);
    setForm({
      user_id: "",
      first_name: "",
      last_name: "",
      email: "",
      date_of_birth: "",
      gender: "Male",
      phone: "",
      address: "",
      department_id: "",
      enrollment_date: "",
      graduation_date: "",
    });
    fetchRows();
  };

  const columns = [
    { key: "student_id", title: "#" },
    { key: "user_id", title: "User ID" },
    { key: "first_name", title: "First Name" },
    { key: "last_name", title: "Last Name" },
    { key: "email", title: "Email" },
    { key: "department_id", title: "Dept" },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Manage Students</h1>

      {/* Form */}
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
          type="date"
          name="date_of_birth"
          className="border p-2 rounded"
          value={form.date_of_birth}
          onChange={onChange}
        />
        <select
          name="gender"
          className="border p-2 rounded"
          value={form.gender}
          onChange={onChange}
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        <input
          name="phone"
          placeholder="Phone"
          className="border p-2 rounded"
          value={form.phone}
          onChange={onChange}
        />
        <input
          name="address"
          placeholder="Address"
          className="border p-2 rounded"
          value={form.address}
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
          name="enrollment_date"
          className="border p-2 rounded"
          value={form.enrollment_date}
          onChange={onChange}
        />
        <input
          type="date"
          name="graduation_date"
          className="border p-2 rounded"
          value={form.graduation_date}
          onChange={onChange}
        />

        <div className="md:col-span-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Create"} Student
          </button>
          {editingId && (
            <button
              type="button"
              className="ml-3 bg-gray-500 text-white px-4 py-2 rounded"
              onClick={() => setEditingId(null)}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Table */}
      <Table
        columns={columns}
        data={rows}
        rowKey="student_id"
        actions={(r) => (
          <div className="flex gap-2">
            <button
              className="bg-yellow-400 px-2 py-1 rounded"
              onClick={() => {
                setEditingId(r.student_id);
                setForm({
                  user_id: r.user_id || "",
                  first_name: r.first_name || "",
                  last_name: r.last_name || "",
                  email: r.email || "",
                  date_of_birth: r.date_of_birth?.slice(0, 10) || "",
                  gender: r.gender || "Male",
                  phone: r.phone || "",
                  address: r.address || "",
                  department_id: r.department_id || "",
                  enrollment_date: r.enrollment_date || "",
                  graduation_date: r.graduation_date || "",
                });
              }}
            >
              Edit
            </button>
            <button
              className="bg-red-600 text-white px-2 py-1 rounded"
              onClick={() => {
                if (window.confirm("Delete student?"))
                  deleteStudent(r.student_id).then(fetchRows);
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
