import React, { useState, useEffect } from "react";
import { updateEmployee, getEmployee } from "../api/employeeApi";

export default function EditEmployeeForm({ employeeId, refresh, onCancel }) {
  const [form, setForm] = useState({ name: "", email: "", department: "", date_joined: "" });

  useEffect(() => {
    const fetchEmployee = async () => {
      const res = await getEmployee(employeeId);
      const { id, ...data } = res.data;  // remove id
      setForm(res.data);
    };
    fetchEmployee();
  }, [employeeId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { id, ...payload } = form;
      const response = await updateEmployee(employeeId, payload);

      // Check if API returned an error
      if (response?.error) {
        alert(response.error);
        return;
      }

      // If successful, refresh list and close form
      refresh();
      onCancel();
    } catch (err) {
      // Handle network/server errors
      alert(err.response?.data?.error || "Something went wrong!");
    }
  };


  return (
    <div>
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
        <input name="date_joined" type="date" value={form.date_joined} onChange={handleChange} required />
        <button type="submit">Update</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}
