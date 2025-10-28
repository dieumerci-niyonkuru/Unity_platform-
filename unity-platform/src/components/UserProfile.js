import React, { useState, useRef } from 'react';
import { apiService } from '../services/api';
import './UserProfile.css';

const UserProfile = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user] = useState(apiService.getCurrentUserSync());
  const fileInputRef = useRef(null);

  const handleProfileClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    apiService.logout();
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Convert image to base64 for storage
      const reader = new FileReader();
      reader.onload = (e) => {
        const userData = {
          ...user,
          avatar: e.target.result
        };
        localStorage.setItem('user', JSON.stringify(userData));
        // Refresh the page to show new profile picture
        window.location.reload();
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditProfile = () => {
    // TODO: Implement profile editing
    alert('Profile editing feature coming soon!');
    setIsDropdownOpen(false);
  };

  const getInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  return (
    <div className="user-profile">
      <div className="profile-container" onClick={handleProfileClick}>
        {user?.avatar ? (
          <img 
            src={user.avatar} 
            alt="Profile" 
            className="profile-picture"
          />
        ) : (
          <div className="profile-avatar">
            {getInitials(user?.name)}
          </div>
        )}
        <span className="profile-arrow">▼</span>
      </div>

      {isDropdownOpen && (
        <div className="profile-dropdown">
          <div className="dropdown-header">
            <div className="user-info">
              {user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt="Profile" 
                  className="dropdown-avatar"
                />
              ) : (
                <div className="dropdown-avatar-initials">
                  {getInitials(user?.name)}
                </div>
              )}
              <div className="user-details">
                <div className="user-name">{user?.name || 'User'}</div>
                <div className="user-email">{user?.email || 'user@example.com'}</div>
                <div className="user-type">{user?.userType || 'Member'}</div>
              </div>
            </div>
          </div>

          <div className="dropdown-divider"></div>

          <div className="dropdown-menu">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleProfilePictureChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            
            <button 
              className="dropdown-item"
              onClick={() => fileInputRef.current?.click()}
            >
              <span className="item-icon">🖼️</span>
              Change Profile Picture
            </button>

            <button className="dropdown-item" onClick={handleEditProfile}>
              <span className="item-icon">⚙️</span>
              Edit Profile
            </button>

            <button className="dropdown-item">
              <span className="item-icon">🔔</span>
              Notifications
            </button>

            <div className="dropdown-divider"></div>

            <button className="dropdown-item logout" onClick={handleLogout}>
              <span className="item-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      )}

      {/* Overlay to close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div 
          className="dropdown-overlay" 
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default UserProfile;