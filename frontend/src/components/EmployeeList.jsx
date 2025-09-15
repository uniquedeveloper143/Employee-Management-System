import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../api/employeeApi";
import AddEmployeeForm from "./AddEmployeeForm";
import EditEmployeeForm from "./EditEmployeeForm";
import SearchBar from "./SearchBar";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage] = useState(2);
  const [filters, setFilters] = useState({
    department: "",
    search: "",
    sort: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await getEmployees({
        page,
        per_page: perPage,
        department: filters.department || undefined,
        search: filters.search || undefined,
        sort: filters.sort || undefined,
      });

      // defensive fallbacks
      setEmployees(res.data.results || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setEmployees([]); // never undefined
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [page, filters]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete?")) {
      await deleteEmployee(id);
      fetchEmployees();
    }
  };

  return (
    <div className="container">
      <h1>Employee Management</h1>
      <SearchBar filters={filters} setFilters={setFilters} />

      {editingId ? (
        <EditEmployeeForm
          employeeId={editingId}
          refresh={fetchEmployees}
          onCancel={() => setEditingId(null)}
        />
      ) : (
        <AddEmployeeForm refresh={fetchEmployees} />
      )}

      {loading ? (
        <p>Loading employees...</p>
      ) : employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Department</th><th>Date Joined</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.date_joined}</td>
                <td className="action-buttons">
                  <button className="edit" onClick={() => setEditingId(emp.id)}>Edit</button>
                  <button className="delete" onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span> Page {page} </span>
        <button disabled={page * perPage >= total} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
