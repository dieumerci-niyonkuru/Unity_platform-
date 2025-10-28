import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Homepage.css';
import SearchBar from '../components/SearchBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { apiService } from '../services/api';
import { sampleBusinesses, sampleJobs } from '../services/sampleData';

const Homepage = () => {
  const navigate = useNavigate();
  const isAuthenticated = apiService.isAuthenticated();
  const user = apiService.getCurrentUserSync();
  
  const featuredBusinesses = sampleBusinesses.slice(0, 3);
  const featuredJobs = sampleJobs.slice(0, 2);

  const stats = [
    { number: '500+', label: 'Businesses Listed' },
    { number: '1K+', label: 'Jobs Posted' },
    { number: '10K+', label: 'Members' },
    { number: '50+', label: 'Countries' }
  ];

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  const handleExploreBusinesses = () => {
    navigate('/directory');
  };

  const handleExploreJobs = () => {
    navigate('/jobs');
  };

  return (
    <div className="homepage">
      {/* ADD HEADER */}
      <Header />
      
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <br></br><br></br>
              <h1>
                Connect <span className="gradient-text">Rwandan Diaspora</span> 
                with Local Opportunities
              </h1>
              <p className="hero-description">
                Your gateway to business partnerships, career opportunities, and investment 
                prospects in Rwanda. Join a thriving community bridging global expertise with local growth.
              </p>
              <div className="hero-actions">
                <button 
                  className="btn-primary"
                  onClick={handleGetStarted}
                >
                  {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                </button>
                <button 
                  className="btn-secondary"
                  onClick={handleExploreBusinesses}
                >
                  Explore Businesses
                </button>
              </div>
              {isAuthenticated && (
                <p style={{ marginTop: '1rem', opacity: 0.9, fontSize: '1.1rem' }}>
                  Welcome back, {user?.name}! 👋
                </p>
              )}
            </div>
            <div className="hero-visual">
              <div className="floating-card business">
                <span>🏢</span>
                <h4>Local Businesses</h4>
                <p>Seeking partnerships</p>
              </div>
              <div className="floating-card diaspora">
                <span>🌍</span>
                <h4>Diaspora</h4>
                <p>Global expertise</p>
              </div>
              <div className="floating-card investment">
                <span>💼</span>
                <h4>Investments</h4>
                <p>Growth opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <h2>Find Your Opportunity</h2>
            <p>Search through businesses, jobs, and investment opportunities</p>
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="actions-section">
        <div className="container">
          <h2 className="section-title">Quick Access</h2>
          <div className="actions-grid">
            <div 
              className="action-card" 
              onClick={handleExploreBusinesses}
            >
              <div className="action-icon">🏢</div>
              <h3>Business Directory</h3>
              <p>Discover local companies seeking partnerships and investment</p>
              <span className="action-count">{sampleBusinesses.length}+ listed</span>
            </div>
            
            <div 
              className="action-card" 
              onClick={handleExploreJobs}
            >
              <div className="action-icon">💼</div>
              <h3>Job Market</h3>
              <p>Find career opportunities matching your skills and experience</p>
              <span className="action-count">{sampleJobs.length}+ available</span>
            </div>
            
            <div 
              className="action-card"
              onClick={handleGetStarted}
            >
              <div className="action-icon">🤝</div>
              <h3>Partnerships</h3>
              <p>Connect with businesses for collaborations and joint ventures</p>
              <span className="action-count">Connect globally</span>
            </div>
            
            <div 
              className="action-card"
              onClick={handleGetStarted}
            >
              <div className="action-icon">🌍</div>
              <h3>Diaspora Network</h3>
              <p>Join the community of Rwandans abroad sharing opportunities</p>
              <span className="action-count">Join community</span>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Businesses</h2>
            <p>Discover promising Rwandan companies seeking growth and partnerships</p>
          </div>
          <div className="featured-grid">
            {featuredBusinesses.map((business, index) => (
              <div 
                key={business.id} 
                className="featured-card"
                onClick={handleExploreBusinesses}
              >
                <div className="card-header">
                  <h3>{business.name}</h3>
                  <div className="rating">
                    ⭐ {business.rating}
                  </div>
                </div>
                <div className="card-category">{business.category}</div>
                <div className="card-location">📍 {business.location}</div>
                <p className="card-description">{business.description}</p>
                <div className="card-footer">
                  <div className="seeking-tags">
                    {business.seeking.slice(0, 2).map((item, idx) => (
                      <span key={idx} className="seeking-tag">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-footer">
            <button 
              className="btn-outline"
              onClick={handleExploreBusinesses}
            >
              View All Businesses
            </button>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make an Impact?</h2>
            <p>Join Unity Platform today and be part of Rwanda's growth story</p>
            <div className="cta-buttons">
              <button 
                className="btn-primary"
                onClick={handleGetStarted}
              >
                {isAuthenticated ? 'Go to Dashboard' : 'Join as Business'}
              </button>
              <button 
                className="btn-secondary"
                onClick={handleGetStarted}
              >
                {isAuthenticated ? 'Browse Opportunities' : 'Join as Individual'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ADD FOOTER */}
      <Footer />
    </div>
  );
};

export default Homepage;