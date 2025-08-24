import React, { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    axios.post("http://localhost:8080/auth/login", { email, password })
      .then(res => {
        localStorage.setItem("user", JSON.stringify(res.data));
        onLogin(res.data);
      })
      .catch(() => setMsg("Invalid credentials"));
  }

  return (
    <div className="bookstore-app">
      <div className="app-header">
        <h1>📚 Bookstore Login</h1>
        <div className="subtitle">Sign in to your account</div>
      </div>
      <div className="main-content" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <form onSubmit={handleSubmit} className="form-section" style={{maxWidth:"350px", margin:"auto", width:"100%"}}>
          <h3 style={{textAlign:"center", marginBottom: "25px"}}>Login</h3>
          {msg && <div className="alert alert-error">{msg}</div>}

          <div className="form-grid">
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{marginBottom:"15px"}}
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              style={{marginBottom:"8px"}}
            />
          </div>

          <button className="btn btn-primary" type="submit" style={{width: "100%", marginTop:"12px"}}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;