import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../IMAGES/logo.jpg";
import "../Auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate(); // hook to redirect

  const togglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you can add your authentication logic
    if (email && password) {
      console.log("Login successful");
      navigate("/home"); // redirect to home page
    } else {
      alert("Please enter valid credentials");
    }
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <div className="auth-header text-center">
          <img src={logo} alt="Snap Store" className="auth-logo" />
          <h2>Welcome Back</h2>
          <p>Login to your Smart Grocery account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            Login
          </button>

          <div className="divider">or</div>

          <p className="text-center">
            Don’t have an account?{" "}
            <Link to="/register" className="text-success">
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;
