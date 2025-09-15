import React, { useState } from "react"; 
import { createEmployee } from "../api/employeeApi";

export default function AddEmployeeForm({ refresh }) {
  const [form, setForm] = useState({ name: "", email: "", department: "", date_joined: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await createEmployee(form);
      // check if the API returns an error field
      if (response?.error) {
        alert(response.error);
        return;
      }

      // Reset form and refresh the list
      setForm({ name: "", email: "", department: "", date_joined: "" });
      refresh();
    } catch (err) {
      // Handle network or server errors
      alert(err.response?.data?.error || "Something went wrong!");
    }
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
        <input name="date_joined" type="date" value={form.date_joined} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
