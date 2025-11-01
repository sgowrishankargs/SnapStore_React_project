import React from "react";
import { Link } from "react-router-dom";
import logo from "../../IMAGES/logo.jpg";
import "./Home.css"; // Works if CSS is in same folder


const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light navbar-custom sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Snap Store" height="40" />
        </Link>

        <div className="mx-3 flex-grow-1">
          <form className="d-flex">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search for groceries..."
              />
              <button className="btn btn-light text-primary" type="submit">
                <i className="fas fa-search"></i>
              </button>
            </div>
          </form>
        </div>

        <div className="d-flex align-items-center">
          <button className="btn ai-chat-btn text-white me-2">
            <i className="fas fa-robot me-1"></i> AI Assistant
          </button>
          <button className="btn btn-outline-light me-2 position-relative">
            <i className="fas fa-shopping-cart"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              3
            </span>
          </button>
          <Link to="/login" className="btn btn-outline-light">
            <i className="fas fa-user me-1"></i> Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
