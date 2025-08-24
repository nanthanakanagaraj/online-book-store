import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import './App.css';

function App() {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("user")) || null
  );

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>📚 Online Bookstore</h1>
        <div className="subtitle">Spring Boot + React Assessment Project</div>
      </div>
      
      <div className="main-content">
        {!user ? (
          <Login onLogin={setUser} />
        ) : (
          <Dashboard user={user} onLogout={handleLogout} />
        )}
      </div>
    </div>
  );
}

export default App;