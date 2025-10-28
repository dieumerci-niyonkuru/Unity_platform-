import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    businesses: 0,
    jobs: 0,
    connections: 0,
    applications: 0
  });

  useEffect(() => {
    const currentUser = apiService.getCurrentUserSync();
    setUser(currentUser);

    // Load dashboard stats
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      // Simulate loading stats from API
      const mockStats = {
        businesses: 24,
        jobs: 156,
        connections: 8,
        applications: 3
      };
      setStats(mockStats);
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    }
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  if (!user) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Dashboard Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <div>
              <h1>Welcome back, {user.name}! 👋</h1>
              <p>Here's what's happening with your Unity Platform account</p>
            </div>
            <div className="header-user">
              {user.avatar ? (
                <img src={user.avatar} alt="Profile" className="header-profile-pic" />
              ) : (
                <div className="header-profile-avatar">
                  {getInitials(user.name)}
                </div>
              )}
              <div className="user-badge">{user.userType}</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-info">
              <h3>{stats.businesses}</h3>
              <p>Businesses Viewed</p>
            </div>
            <button className="stat-action">View All</button>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-info">
              <h3>{stats.jobs}</h3>
              <p>Jobs Available</p>
            </div>
            <button className="stat-action">Browse Jobs</button>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🤝</div>
            <div className="stat-info">
              <h3>{stats.connections}</h3>
              <p>Connections</p>
            </div>
            <button className="stat-action">Manage</button>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📄</div>
            <div className="stat-info">
              <h3>{stats.applications}</h3>
              <p>Applications</p>
            </div>
            <button className="stat-action">View</button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-grid">
            <div className="action-card" onClick={() => window.location.href = '/jobs'}>
              <div className="action-icon">💼</div>
              <h3>Find Jobs</h3>
              <p>Browse latest job opportunities in Rwanda</p>
            </div>
            
            <div className="action-card" onClick={() => window.location.href = '/directory'}>
              <div className="action-icon">🏢</div>
              <h3>Business Directory</h3>
              <p>Discover local businesses and opportunities</p>
            </div>
            
            <div className="action-card">
              <div className="action-icon">👥</div>
              <h3>My Network</h3>
              <p>Connect with other diaspora members</p>
            </div>
            
            <div className="action-card">
              <div className="action-icon">⚙️</div>
              <h3>Profile Settings</h3>
              <p>Update your profile and preferences</p>
            </div>
          </div>
        </div>

        {/* User Profile Section */}
        <div className="user-info-section">
          <h2>Your Profile</h2>
          <div className="user-info-card">
            <div className="user-avatar-large">
              {user.avatar ? (
                <img src={user.avatar} alt="Profile" />
              ) : (
                <div className="avatar-initials-large">
                  {getInitials(user.name)}
                </div>
              )}
            </div>
            <div className="user-details">
              <h3>{user.name}</h3>
              <p className="user-email">{user.email}</p>
              <p className="user-type">Account Type: <span className="user-badge">{user.userType}</span></p>
              <p className="member-since">Member since: {new Date().toLocaleDateString()}</p>
              <div className="profile-actions">
                <button className="btn-primary">Edit Profile</button>
                <button className="btn-outline">Change Photo</button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">👀</div>
              <div className="activity-content">
                <p>You viewed <strong>Kigali Tech Hub</strong> profile</p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">💼</div>
              <div className="activity-content">
                <p>You applied for <strong>Frontend Developer</strong> position</p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🤝</div>
              <div className="activity-content">
                <p>You connected with <strong>Marie Resident</strong></p>
                <span className="activity-time">3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;