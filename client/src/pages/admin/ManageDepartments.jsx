import React, { useEffect, useState } from "react";
import Table from "../../components/Table";
import {
  listDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../api/departments";

export default function ManageDepartments() {
  const [rows, setRows] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    department_name: "",
    department_head: "",
    contact_email: "",
  });

  const fetchRows = async () => {
    try {
      const { data } = await listDepartments();
      // ✅ Ensure rows is always an array
      if (Array.isArray(data)) {
        setRows(data);
      } else if (data?.departments && Array.isArray(data.departments)) {
        setRows(data.departments);
      } else {
        setRows([]);
      }
    } catch (err) {
      console.error("Failed to fetch departments:", err);
      setRows([]);
    }
  };

  useEffect(() => {
    fetchRows();
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (editingId) await updateDepartment(editingId, form);
    else await createDepartment(form);

    setEditingId(null);
    setForm({ department_name: "", department_head: "", contact_email: "" });
    fetchRows();
  };

  const columns = [
    { key: "department_id", title: "#" },
    { key: "department_name", title: "Name" },
    { key: "department_head", title: "Head" },
    { key: "contact_email", title: "Email" },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Manage Departments</h1>
      <form
        onSubmit={onSubmit}
        className="bg-white p-4 rounded shadow grid md:grid-cols-3 gap-3"
      >
        <input
          name="department_name"
          placeholder="Name"
          className="border p-2 rounded"
          value={form.department_name}
          onChange={onChange}
        />
        <input
          name="department_head"
          placeholder="Head"
          className="border p-2 rounded"
          value={form.department_head}
          onChange={onChange}
        />
        <input
          name="contact_email"
          placeholder="Email"
          className="border p-2 rounded"
          value={form.contact_email}
          onChange={onChange}
        />
        <div className="md:col-span-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {editingId ? "Update" : "Create"} Department
          </button>
        </div>
      </form>

      <Table
        columns={columns}
        data={rows}
        rowKey="department_id"
        actions={(r) => (
          <div className="flex gap-2">
            <button
              className="bg-yellow-400 px-2 py-1 rounded"
              onClick={() => {
                setEditingId(r.department_id);
                setForm({
                  department_name: r.department_name || "",
                  department_head: r.department_head || "",
                  contact_email: r.contact_email || "",
                });
              }}
            >
              Edit
            </button>
            <button
              className="bg-red-600 text-white px-2 py-1 rounded"
              onClick={() => {
                if (window.confirm("Delete department?")) {
                  deleteDepartment(r.department_id).then(fetchRows);
                }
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
