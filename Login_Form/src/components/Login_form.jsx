import { useState } from "react";
import React from "react";
import "../LoginForm.modules.css";

const Login_Form = () => {
  //Created state variables
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();

    console.log({
      username,
      password,
    });

    setPassword("");
    setUsername("");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>
        <p className="subtitle">Welcome back! Please login.</p>

        <form onSubmit={handleFormSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <footer>
          <p>
            Don't have an account? <a href="#">Sign Up</a>
          </p>
          <p className="copyright">© 2026 Your Company. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Login_Form;
