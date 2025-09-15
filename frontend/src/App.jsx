import React from "react";
import EmployeeList from "./components/EmployeeList";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Employee Management System</h1>
      <EmployeeList />
    </div>
  );
}