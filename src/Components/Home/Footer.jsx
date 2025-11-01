import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // Works if CSS is in same folder


const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5>Snap store</h5>
            <p>Revolutionizing your grocery shopping experience with AI.</p>
          </div>
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><a href="#">Supermarkets</a></li>
              <li><a href="#">AI Assistant</a></li>
              <li><a href="#">My Account</a></li>
              <li><a href="#">Cart</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h5>Contact Us</h5>
            <address>
              <p><i className="fas fa-map-marker-alt me-2"></i>123 G Towers, Collectorate, Dharmapuri-636705</p>
              <p><i className="fas fa-phone me-2"></i>+91 9876543210</p>
              <p><i className="fas fa-envelope me-2"></i>info@snapstore.com</p>
            </address>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p className="mb-0">&copy; 2023 Snap store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
