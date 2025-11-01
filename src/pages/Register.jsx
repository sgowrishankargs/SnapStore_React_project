import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../IMAGES/logo.jpg";
import "../Auth.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registration submitted");
    // Add registration logic here
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="auth-header">
          <img src={logo} alt="Smart Grocery Logo" className="auth-logo" />
          <h2>Create Account</h2>
          <p>Join Smart Grocery and start shopping smarter</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Create password"
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={togglePassword}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button type="submit" className="auth-btn">
            Register
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <div className="text-center">
          <p>
            Already have an account? <Link className="text-success" to="/">Login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
