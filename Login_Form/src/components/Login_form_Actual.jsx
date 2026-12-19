import { useState } from "react";
import React from "react";
import "../LoginForm.modules.css";

const Login_Form_Actual = () => {

  //Created state variables
  const [user, setUser] = useState({
    username: "",
    password: "",
  });


  //function to handle input changes
  const handleInputChange = (e) => {
    const [name, value] = e.target;

    setUser((prevObj) => {
      return { ...prevObj, [name]: value };
    });
  };


  //to handle form submit
  const handleFormSubmit = (e) => {
    e.preventDefault();

    setUser({ username: "", password: "" });
    console.log(user);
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
              value={user.username}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={user.password}
              onChange={handleInputChange}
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

export default Login_Form_Actual;
