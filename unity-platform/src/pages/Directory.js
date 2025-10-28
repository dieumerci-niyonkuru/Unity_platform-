// src/pages/Directory.js
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';
import SearchBar from '../components/SearchBar'; // 🆕 ADD SEARCHBAR COMPONENT
import './Directory.css';

const Directory = () => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const categories = ['All', 'Technology', 'Agriculture', 'Tourism', 'Manufacturing', 'Energy', 'Services'];

  // Load businesses on component mount
  useEffect(() => {
    loadBusinesses();
  }, []);

  // Load businesses function
  const loadBusinesses = async () => {
    try {
      setLoading(true);
      console.log('Loading businesses...');
      
      // Try to get data from API first
      let data;
      try {
        data = await apiService.getBusinesses();
        console.log('API data received:', data);
      } catch (apiError) {
        console.log('API failed, using sample data:', apiError);
        data = getSampleBusinesses();
      }
      
      setBusinesses(data || []);
    } catch (error) {
      console.error('Failed to load businesses:', error);
      // Final fallback
      setBusinesses(getSampleBusinesses());
    } finally {
      setLoading(false);
    }
  };

  // Sample data fallback
  const getSampleBusinesses = () => {
    return [
      {
        id: 1,
        name: "Tech Startup Rwanda",
        description: "Innovative tech solutions for East Africa providing cutting-edge software development and digital transformation services.",
        category: "Technology",
        location: "Kigali, Rwanda",
        rating: 4.8,
        reviews: 127,
        founded: 2020,
        employees: "10-50",
        seeking: ["Investors", "Technical Partners", "Market Expansion"]
      },
      {
        id: 2,
        name: "Green Farms Ltd",
        description: "Sustainable agriculture and organic farming specializing in avocado and coffee production for export markets.",
        category: "Agriculture",
        location: "Musanze, Rwanda",
        rating: 4.6,
        reviews: 89,
        founded: 2018,
        employees: "50-100",
        seeking: ["Equipment Partners", "Export Opportunities", "Investors"]
      },
      {
        id: 3,
        name: "Visit Rwanda Tours",
        description: "Premium tourism experiences and gorilla tracking adventures in Rwanda's beautiful national parks.",
        category: "Tourism",
        location: "Rubavu, Rwanda",
        rating: 4.9,
        reviews: 203,
        founded: 2015,
        employees: "20-50",
        seeking: ["Tour Operators", "Hotel Partnerships", "Marketing Partners"]
      },
      {
        id: 4,
        name: "Kigali Manufacturing Co.",
        description: "Local manufacturing and production of construction materials and household goods.",
        category: "Manufacturing",
        location: "Kigali, Rwanda",
        rating: 4.4,
        reviews: 67,
        founded: 2019,
        employees: "100-200",
        seeking: ["Raw Materials", "Distribution Partners", "Technology Upgrades"]
      },
      {
        id: 5,
        name: "Rwanda Energy Solutions",
        description: "Renewable energy and power infrastructure development focusing on solar and hydro power.",
        category: "Energy",
        location: "Huye, Rwanda",
        rating: 4.7,
        reviews: 94,
        founded: 2017,
        employees: "30-70",
        seeking: ["Investors", "Technology Partners", "Government Contracts"]
      },
      {
        id: 6,
        name: "Business Services Rwanda",
        description: "Professional services and business consulting for international companies entering East African markets.",
        category: "Services",
        location: "Kigali, Rwanda",
        rating: 4.5,
        reviews: 156,
        founded: 2016,
        employees: "15-40",
        seeking: ["International Clients", "Strategic Partners", "Service Expansion"]
      }
    ];
  };

  // Handle search from SearchBar component
  const handleSearch = (searchTerm) => {
    console.log('Search term received:', searchTerm);
    setSearchQuery(searchTerm);
  };

  // Filter and sort businesses
  const filteredBusinesses = businesses
    .filter(business => {
      const matchesCategory = selectedCategory === 'All' || business.category === selectedCategory;
      const matchesSearch = !searchQuery || 
        business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        business.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (business.seeking && business.seeking.some(item => 
          item.toLowerCase().includes(searchQuery.toLowerCase())
        ));
      
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'reviews':
          return (b.reviews || 0) - (a.reviews || 0);
        default:
          return 0;
      }
    });

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortBy('rating');
    setIsFilterOpen(false);
  };

  const viewBusinessProfile = (businessId) => {
    navigate(`/business/${businessId}`);
  };

  return (
    <div className="directory-page">
      <div className="container">
        {/* Header Section */}
        <div className="directory-header">
          <div className="header-content">
            <h1>Business Directory</h1>
            <p>Discover innovative Rwandan businesses seeking partnerships, investment, and growth opportunities</p>
          </div>
          <div className="header-stats">
            <div className="stat">
              <span className="number">{businesses.length}</span>
              <span className="label">Businesses</span>
            </div>
            <div className="stat">
              <span className="number">{categories.length - 1}+</span>
              <span className="label">Industries</span>
            </div>
            <div className="stat">
              <span className="number">50+</span>
              <span className="label">Countries</span>
            </div>
          </div>
        </div>

        {/* 🆕 REPLACED: Use SearchBar Component Instead */}
        <div className="jobs-search-bar">
          <SearchBar 
            onSearch={handleSearch}
            placeholder="Search businesses, services, or opportunities..."
          />
        </div>

        {/* Categories Filter */}
        <div className="filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="loading">Loading businesses...</div>
        ) : (
          <>
            {/* Results Info */}
            <div className="results-info">
              <div className="results-stats">
                <span className="count">{filteredBusinesses.length}</span>
                <span>businesses found</span>
                {(searchQuery || selectedCategory !== 'All') && (
                  <div className="active-filters">
                    {searchQuery && (
                      <span className="active-filter">
                        Search: "{searchQuery}"
                        <button onClick={() => setSearchQuery('')}>✕</button>
                      </span>
                    )}
                    {selectedCategory !== 'All' && (
                      <span className="active-filter">
                        Category: {selectedCategory}
                        <button onClick={() => setSelectedCategory('All')}>✕</button>
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Business Grid */}
            <div className="business-grid">
              {filteredBusinesses.length > 0 ? (
                filteredBusinesses.map((business) => (
                  <div key={business.id} className="business-card">
                    <div className="card-badge">
                      <span className="rating">⭐ {business.rating || 4.0}</span>
                      <span className="reviews">({business.reviews || 0})</span>
                    </div>
                    
                    <div className="card-header">
                      <div className="business-logo">
                        {business.name.charAt(0)}
                      </div>
                      <div className="business-info">
                        <h3>{business.name}</h3>
                        <span className="category">{business.category}</span>
                      </div>
                    </div>

                    <div className="card-body">
                      <div className="location">
                        <span>📍</span>
                        {business.location}
                      </div>
                      <p className="description">{business.description}</p>
                      
                      <div className="business-meta">
                        <div className="meta-item">
                          <span className="label">Founded</span>
                          <span className="value">{business.founded || 'N/A'}</span>
                        </div>
                        <div className="meta-item">
                          <span className="label">Employees</span>
                          <span className="value">{business.employees || 'N/A'}</span>
                        </div>
                      </div>

                      {business.seeking && business.seeking.length > 0 && (
                        <div className="seeking-section">
                          <h4>Seeking:</h4>
                          <div className="seeking-tags">
                            {business.seeking.map((item, idx) => (
                              <span key={idx} className="seeking-tag">{item}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="card-footer">
                      <button 
                        className="btn-secondary"
                        onClick={() => viewBusinessProfile(business.id)}
                      >
                        View Profile
                      </button>
                      <button className="btn-primary">
                        Contact
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <div className="no-results-icon">🔍</div>
                  <h3>No businesses found</h3>
                  <p>We couldn't find any businesses matching your criteria. Try adjusting your search or filters.</p>
                  <button onClick={clearFilters} className="btn-primary">
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Directory;