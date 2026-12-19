import React from "react";
import { useState } from "react";
import "../registrationForm.modules.css";

const Registration_Form_Actual = () => {


  //create state variables for each input field
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });


  //created function to handle input changes and update the corresponding state variable
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setUser((prevObj) => {
      return { ...prevObj, [name]: value };
    });
  };


  //function to handle form submission and display an alert with the entered information
  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log(user);

    setUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phoneNumber: "",
    });
  };


  
  return (
    <div className="signup-container">
      <h1>Create Account</h1>
      <p className="subtitle">
        Please fill in the details to create your account.
      </p>

      <form className="signup-form" onSubmit={handleFormSubmit}>
        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            placeholder="Enter your first name"
            value={user.firstName}
            onChange={handleInputChange}
            required
          ></input>
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            placeholder="Enter your last name"
            value={user.lastName}
            onChange={handleInputChange}
            required
          ></input>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={handleInputChange}
            required
          ></input>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Create a password"
            value={user.password}
            onChange={handleInputChange}
            required
          ></input>
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="Enter your phone number"
            value={user.phoneNumber}
            onChange={handleInputChange}
            required
          ></input>
        </div>

        <button type="submit" className="signup-btn">
          Sign Up
        </button>
      </form>

      <footer>
        <p>
          Already have an account?
          <a href="#">Login</a>
        </p>
        <p className="copyright">
          &copy; 2026 Your Company. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Registration_Form_Actual;
