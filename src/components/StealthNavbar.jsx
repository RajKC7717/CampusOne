import React from 'react';
import './StealthNavbar.css';

const StealthNavbar = () => {
  return (
    <div className="stealth-navbar">
      
      {/* 1. Visual Cue (The glow line when collapsed) */}
      <div className="nav-cue" />

      {/* 2. The Full Menu Content (Visible only on hover) */}
      <div className="nav-content">
        
        {/* LEFT: Minimal Logo */}
        <div className="nav-logo">
          CampusOS
        </div>

        {/* MIDDLE: Navigation Links */}
        <ul className="nav-links">
          <li><a href="#features" className="nav-link">Features</a></li>
          <li><a href="/events/public" className="nav-link">Events</a></li>
          <li><a href="/clubs" className="nav-link">Clubs</a></li>
          <li><a href="/about" className="nav-link">About</a></li>
          <li><a href="/contact" className="nav-link">Contact</a></li>
        </ul>

        {/* RIGHT: Auth Buttons */}
        <div className="nav-auth">
          <a href="/login" className="nav-link btn-login">Login</a>
          <a href="/register" className="btn-register">Register</a>
        </div>

      </div>
    </div>
  );
};

export default StealthNavbar;