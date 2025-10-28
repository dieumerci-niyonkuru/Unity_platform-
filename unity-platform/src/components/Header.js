import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import Logo from './Logo';
import UserProfile from './UserProfile';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const authStatus = apiService.isAuthenticated();
      const userData = apiService.getCurrentUserSync();
      setIsAuthenticated(authStatus);
      setUser(userData);
    };

    checkAuth();
    
    const handleStorageChange = () => checkAuth();
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [location]);

  const handleJoinNow = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
    setIsMenuOpen(false);
  };

  const getNavItems = () => {
    const baseItems = [
      { path: '/', label: 'Home', icon: '🏠' },
      { path: '/directory', label: 'Directory', icon: '🏢' },
      { path: '/jobs', label: 'Jobs', icon: '💼' },
    ];

    if (isAuthenticated) {
      return [
        ...baseItems,
        { path: '/dashboard', label: 'Dashboard', icon: '📊' },
      ];
    } else {
      return [
        ...baseItems,
        { path: '/login', label: 'Login', icon: '👤' }
      ];
    }
  };

  const navItems = getNavItems();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-background">
        <div className="bg-shape shape-1"></div>
        <div className="bg-shape shape-2"></div>
        <div className="bg-shape shape-3"></div>
        <div className="bg-shape shape-4"></div>
      </div>
      
      <div className="container">
        <div className="header-content">
          <div onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <Logo />
          </div>

          <nav className="desktop-nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            
            {/* User Profile or Join Now Button */}
            {isAuthenticated ? (
              <UserProfile />
            ) : (
              <button className="cta-button" onClick={handleJoinNow}>
                Join Now
              </button>
            )}
          </nav>

          <button 
            className={`mobile-menu-btn ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
            <div className="mobile-nav-header">
              <Logo />
              <button 
                className="mobile-menu-close"
                onClick={() => setIsMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="mobile-nav-items">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
              
              {isAuthenticated && user && (
                <div className="mobile-user-info">
                  <div className="mobile-user-avatar">
                    {user.avatar ? (
                      <img src={user.avatar} alt="Profile" />
                    ) : (
                      <div className="mobile-avatar-initials">
                        {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
                      </div>
                    )}
                  </div>
                  <div className="mobile-user-details">
                    <div className="mobile-user-name">{user.name}</div>
                    <div className="mobile-user-email">{user.email}</div>
                  </div>
                </div>
              )}
            </div>
            <button className="mobile-cta-button" onClick={handleJoinNow}>
              {isAuthenticated ? 'Go to Dashboard' : 'Join Unity Platform'}
            </button>
            
            {isAuthenticated && (
              <button 
                className="mobile-logout-button"
                onClick={() => {
                  apiService.logout();
                  setIsMenuOpen(false);
                }}
              >
                <span className="nav-icon">🚪</span>
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;