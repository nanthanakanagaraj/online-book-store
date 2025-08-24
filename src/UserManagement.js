import React, { useEffect, useState } from "react";
import axios from "axios";

function UserManagement({ goBack }) {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/users")
      .then(res => setUsers(Array.isArray(res.data) ? res.data : []))
      .catch(() => {
        setUsers([]);
        setMsg("Failed to load users.");
      });
  }, []);

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>👤 User Management</h1>
        <div className="subtitle">Admin - View registered users</div>
      </div>
      <div className="main-content">
        <button className="btn btn-back" onClick={goBack}>← Back to Dashboard</button>
        {msg && (
          <div className="alert alert-error">{msg}</div>
        )}

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="4" style={{textAlign: 'center'}}>No users found.</td></tr>
              ) : (
                users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserManagement;