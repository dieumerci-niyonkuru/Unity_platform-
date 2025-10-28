// src/components/Logo.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Logo.css';

const Logo = () => {
  return (
    <Link to="/" className="logo-link">
      <div className="logo-container">
        <div className="logo-circle">
          <div className="logo-text">
            <span className="logo-name">DIEU MERCI&copy;</span>
          </div>
        </div>
        <div className="logo-tagline">
          <span className="platform-name">Unity Platform</span>
          <span className="platform-desc">Connect • Grow • Thrive</span>
        </div>
      </div>
    </Link>
  );
};

export default Logo;