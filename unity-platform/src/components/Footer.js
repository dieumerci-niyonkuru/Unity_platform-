// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/directory', label: 'Business Directory' },
    { path: '/jobs', label: 'Job Market' },
    { path: '/login', label: 'Login' }
  ];

  const resources = [
    { label: 'For Businesses', path: '/businesses' },
    { label: 'For Diaspora', path: '/diaspora' },
    { label: 'Investment Guide', path: '/investment' },
    { label: 'Success Stories', path: '/success' }
  ];

  const support = [
    { label: 'Help Center', path: '/help' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section brand-section">
            <div className="footer-logo">
              <Logo />
            </div>
            <p className="brand-description">
              Bridging global expertise with local opportunities. Empowering Rwandan 
              businesses and diaspora members to connect, collaborate, and grow together.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                🐦
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                💼
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                📷
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              {resources.map(resource => (
                <li key={resource.path}>
                  <Link to={resource.path} className="footer-link">
                    {resource.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              {support.map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section newsletter-section">
            <h4>Stay Updated</h4>
            <p>Get the latest opportunities and news from Rwanda</p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button className="newsletter-btn">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              © {currentYear} Unity Platform. All rights reserved.
            </div>
            <div className="footer-bottom-links">
              <span>Made with Dieu Merci Niyonkuru from Rwanda</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;