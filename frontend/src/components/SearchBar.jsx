import React from "react";
import "./SearchBar.css"; // optional scoped CSS for better styling

export default function SearchBar({ filters, setFilters }) {
  const handleChange = (field, value) => {
    setFilters({ ...filters, [field]: value });
  };

  return (
    <div className="search-bar">
      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search by name or email"
        value={filters.search}
        onChange={(e) => handleChange("search", e.target.value)}
        aria-label="Search employees"
      />

      {/* Filter by department */}
      <select
        value={filters.department}
        onChange={(e) => handleChange("department", e.target.value)}
        aria-label="Filter by department"
      >
        <option value="">All Departments</option>
        <option value="HR">HR</option>
        <option value="Software Engineer">Software Engineer</option>
        <option value="AI/ML Engineer">AI/ML Engineer</option>
      </select>

      {/* Sort */}
      <select
        value={filters.sort}
        onChange={(e) => handleChange("sort", e.target.value)}
        aria-label="Sort employees"
      >
        <option value="">Sort By</option>
        <option value="name">Name ↑ (A-Z)</option>
        <option value="-name">Name ↓ (Z-A)</option>
        <option value="date_joined">Date Joined ↑ (Oldest)</option>
        <option value="-date_joined">Date Joined ↓ (Newest)</option>
      </select>
    </div>
  );
}
