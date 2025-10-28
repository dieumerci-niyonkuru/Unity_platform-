import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import './Login.css';

// Import your logo component
import Logo from '../components/Logo';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'diaspora',
    rememberMe: false,
    profilePicture: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profilePreview, setProfilePreview] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Profile picture must be less than 5MB');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setProfilePreview(event.target.result);
        setFormData(prev => ({
          ...prev,
          profilePicture: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeProfilePicture = () => {
    setProfilePreview(null);
    setFormData(prev => ({
      ...prev,
      profilePicture: null
    }));
    // Reset file input
    const fileInput = document.getElementById('profilePicture');
    if (fileInput) fileInput.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!isLogin) {
        // Registration validation
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Passwords do not match!');
        }

        if (formData.password.length < 6) {
          throw new Error('Password must be at least 6 characters long');
        }
      }

      if (isLogin) {
        // Login logic
        const credentials = {
          email: formData.email,
          password: formData.password
        };
        
        const result = await apiService.login(credentials);
        
        if (result.success) {
          // Store remember me preference
          if (formData.rememberMe) {
            localStorage.setItem('rememberMe', 'true');
          }
          
          // Redirect to dashboard
          navigate('/dashboard');
        } else {
          throw new Error(result.message || 'Login failed');
        }
      } else {
        // Registration logic
        const userData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          userType: formData.userType,
          avatar: formData.profilePicture // Include profile picture
        };
        
        const result = await apiService.register(userData);
        
        if (result.success) {
          // Store profile picture in user data
          if (formData.profilePicture) {
            const userWithAvatar = {
              ...result.user,
              avatar: formData.profilePicture
            };
            localStorage.setItem('user', JSON.stringify(userWithAvatar));
          }

          alert('Account created successfully! Please log in.');
          setIsLogin(true); // Switch to login form
          // Clear form
          setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            userType: 'diaspora',
            rememberMe: false,
            profilePicture: null
          });
          setProfilePreview(null);
        } else {
          throw new Error(result.message || 'Registration failed');
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      setError(error.message || `Something went wrong during ${isLogin ? 'login' : 'registration'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    alert(`Social login with ${provider} will be implemented soon`);
  };

  const switchToLogin = () => {
    setIsLogin(true);
    setError('');
    setProfilePreview(null);
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      userType: 'diaspora',
      rememberMe: false,
      profilePicture: null
    });
  };

  const switchToRegister = () => {
    setIsLogin(false);
    setError('');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Left Side - Visual */}
        <div className="login-visual">
          <div className="visual-content">
            <div className="logo-container">
              <Logo />
            </div>
            <h2>Welcome to Unity Platform</h2>
            <p>
              {isLogin 
                ? 'Sign in to connect with opportunities in Rwanda' 
                : 'Join our community and discover amazing opportunities'
              }
            </p>
            <div className="features-list">
              <div className="feature">
                <span className="feature-icon">🏢</span>
                <span>Connect with Businesses</span>
              </div>
              <div className="feature">
                <span className="feature-icon">💼</span>
                <span>Find Job Opportunities</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🤝</span>
                <span>Build Partnerships</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🌍</span>
                <span>Global Rwandan Network</span>
              </div>
            </div>
          </div>
          <div className="visual-background">
            <div className="bg-shape shape-1"></div>
            <div className="bg-shape shape-2"></div>
            <div className="bg-shape shape-3"></div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="login-form-container">
          <div className="form-header">
            <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
            <p>
              {isLogin 
                ? "Don't have an account? " 
                : "Already have an account? "
              }
              <span 
                className="switch-mode"
                onClick={isLogin ? switchToRegister : switchToLogin}
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </span>
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          {/* Social Login */}
          <div className="social-login">
            <button 
              className="social-btn google"
              onClick={() => handleSocialLogin('Google')}
              type="button"
              disabled={loading}
            >
              <span className="social-icon">🔍</span>
              Continue with Google
            </button>
            <button 
              className="social-btn linkedin"
              onClick={() => handleSocialLogin('LinkedIn')}
              type="button"
              disabled={loading}
            >
              <span className="social-icon">💼</span>
              Continue with LinkedIn
            </button>
          </div>

          <div className="divider">
            <span>or continue with email</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <>
                {/* Profile Picture Upload */}
                <div className="form-group">
                  <label htmlFor="profilePicture">Profile Picture</label>
                  <div className="profile-upload-container">
                    <div className="profile-preview-container">
                      {profilePreview ? (
                        <div className="profile-preview-with-remove">
                          <img src={profilePreview} alt="Profile preview" className="profile-preview" />
                          <button 
                            type="button"
                            className="remove-profile-pic"
                            onClick={removeProfilePicture}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div className="profile-upload-placeholder">
                          <span className="upload-icon">📷</span>
                          <span className="upload-text">Add Photo</span>
                        </div>
                      )}
                    </div>
                    <input
                      type="file"
                      id="profilePicture"
                      name="profilePicture"
                      accept="image/*"
                      onChange={handleProfilePictureChange}
                      disabled={loading}
                      className="file-input-hidden"
                    />
                    <label htmlFor="profilePicture" className="file-input-label">
                      Choose File
                    </label>
                    {profilePreview && (
                      <span className="file-selected">Photo selected</span>
                    )}
                  </div>
                  <small className="file-hint">JPG, PNG or GIF • Max 5MB</small>
                </div>

                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    disabled={loading}
                  />
                </div>
              </>
            )}

            {/* Email Field */}
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                disabled={loading}
              />
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={loading}
                minLength="6"
              />
            </div>

            {!isLogin && (
              <>
                {/* Confirm Password Field */}
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    disabled={loading}
                    minLength="6"
                  />
                </div>

                {/* User Type Selection */}
                <div className="form-group">
                  <label>I am a:</label>
                  <div className="user-type-options">
                    <label className="user-type-option">
                      <input
                        type="radio"
                        name="userType"
                        value="diaspora"
                        checked={formData.userType === 'diaspora'}
                        onChange={handleChange}
                        disabled={loading}
                      />
                      <span className="option-content">
                        <span className="option-icon">🌍</span>
                        <span className="option-text">
                          <strong>Diaspora Member</strong>
                          <small>Living abroad, looking to connect</small>
                        </span>
                      </span>
                    </label>
                    <label className="user-type-option">
                      <input
                        type="radio"
                        name="userType"
                        value="resident"
                        checked={formData.userType === 'resident'}
                        onChange={handleChange}
                        disabled={loading}
                      />
                      <span className="option-content">
                        <span className="option-icon">🇷🇼</span>
                        <span className="option-text">
                          <strong>Rwandan Resident</strong>
                          <small>Living in Rwanda</small>
                        </span>
                      </span>
                    </label>
                    <label className="user-type-option">
                      <input
                        type="radio"
                        name="userType"
                        value="business"
                        checked={formData.userType === 'business'}
                        onChange={handleChange}
                        disabled={loading}
                      />
                      <span className="option-content">
                        <span className="option-icon">🏢</span>
                        <span className="option-text">
                          <strong>Business</strong>
                          <small>Company or organization</small>
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
              </>
            )}

            {isLogin && (
              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span className="checkmark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot password?
                </Link>
              </div>
            )}

            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? (
                <div className="loading-spinner">
                  <div className="spinner"></div>
                </div>
              ) : null}
              {loading ? (
                isLogin ? 'Signing In...' : 'Creating Account...'
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          <div className="form-footer">
            <p>
              By continuing, you agree to our{' '}
              <Link to="/terms">Terms of Service</Link> and{' '}
              <Link to="/privacy">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;