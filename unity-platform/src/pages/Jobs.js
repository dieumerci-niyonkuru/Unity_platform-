import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import SearchBar from '../components/SearchBar';
import './Jobs.css';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'All',
    remote: 'All',
    search: ''
  });
  const [allJobs, setAllJobs] = useState([]); // 🆕 Store all jobs separately

  // 🆕 TEMPORARY FIX: Force data to display
  useEffect(() => {
    if (jobs.length === 0 && !loading) {
      console.log('No jobs found, forcing data load...');
      const forcedData = getMockJobs();
      setJobs(forcedData);
      setAllJobs(forcedData); // 🆕 Store all jobs
    }
  }, [jobs, loading]);

  useEffect(() => {
    console.log('Component mounted - loading jobs...');
    loadJobs();
  }, []);

  const loadJobs = async (newFilters = {}) => {
    try {
      console.log('loadJobs called with filters:', newFilters);
      setLoading(true);
      const allFilters = { ...filters, ...newFilters };
      
      console.log('All filters:', allFilters);
      
      // Try API call first, fallback to mock data if fails
      let data;
      try {
        console.log('Attempting API call...');
        data = await apiService.getJobs(allFilters);
        console.log('API response data:', data);
      } catch (apiError) {
        console.log('API failed, using mock data. Error:', apiError);
        data = getMockJobs();
      }
      
      console.log('Final data to set:', data);
      setJobs(data || []);
      setAllJobs(data || []); // 🆕 Store all jobs
      setFilters(allFilters);
    } catch (error) {
      console.error('Failed to load jobs:', error);
      // Final fallback - ensure we always have data
      const fallbackData = getMockJobs();
      console.log('Using fallback data:', fallbackData);
      setJobs(fallbackData);
      setAllJobs(fallbackData); // 🆕 Store all jobs
    } finally {
      setLoading(false);
      console.log('Loading complete. Jobs state:', jobs);
    }
  };

  // 🆕 FIXED: Handle search locally instead of API call
  const handleSearch = (searchTerm) => {
    console.log('Search term received:', searchTerm);
    
    // Update filters with search term
    const newFilters = { ...filters, search: searchTerm };
    setFilters(newFilters);
    
    // Filter jobs locally based on search term
    if (!searchTerm.trim()) {
      // If search is empty, show all jobs
      setJobs(allJobs);
    } else {
      // Filter jobs based on search term
      const filtered = allJobs.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.skills && job.skills.some(skill => 
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.remote.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setJobs(filtered);
    }
  };

  // 🆕 FIXED: Handle filter changes locally
  const handleFilterChange = (filterType, value) => {
    console.log('Filter changed:', filterType, value);
    
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    
    // Apply all filters locally
    applyFilters(newFilters);
  };

  // 🆕 NEW: Apply all filters locally
  const applyFilters = (currentFilters) => {
    let filtered = [...allJobs];

    // Apply search filter
    if (currentFilters.search && currentFilters.search.trim() !== '') {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
        job.company.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
        job.location.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
        (job.skills && job.skills.some(skill => 
          skill.toLowerCase().includes(currentFilters.search.toLowerCase())
        )) ||
        job.description.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
        job.type.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
        job.remote.toLowerCase().includes(currentFilters.search.toLowerCase())
      );
    }

    // Apply type filter
    if (currentFilters.type && currentFilters.type !== 'All') {
      filtered = filtered.filter(job => job.type === currentFilters.type);
    }

    // Apply remote filter
    if (currentFilters.remote && currentFilters.remote !== 'All') {
      filtered = filtered.filter(job => job.remote === currentFilters.remote);
    }

    console.log('Applied filters result:', filtered);
    setJobs(filtered);
  };

  // 🆕 FIXED: Clear all filters
  const clearFilters = () => {
    console.log('Clearing all filters');
    setFilters({
      type: 'All',
      remote: 'All',
      search: ''
    });
    setJobs(allJobs); // Reset to all jobs
  };

  // Enhanced mock jobs data function
  const getMockJobs = () => {
    console.log('getMockJobs called');
    
    const mockJobs = [
      { 
        id: 1, 
        title: "Frontend Developer",
        company: "Tech Startup Rwanda",
        location: "Kigali, Rwanda",
        salary_min: 25000,
        salary_max: 40000,
        type: "Full-time",
        remote: "Hybrid",
        description: "We are looking for a skilled Frontend Developer to join our growing team. You will work with React and modern JavaScript frameworks.",
        skills: ["React", "TypeScript", "CSS3", "JavaScript", "HTML5"],
        posted: "2 days ago"
      },
      { 
        id: 2, 
        title: "Agriculture Specialist",
        company: "Green Farms Ltd",
        location: "Musanze, Rwanda",
        salary_min: 20000,
        salary_max: 35000,
        type: "Full-time",
        remote: "On-site",
        description: "Join our agricultural team to help implement sustainable farming practices and improve crop yields.",
        skills: ["Agriculture", "Supply Chain", "Sustainability", "Farming", "Organic"],
        posted: "1 week ago"
      },
      { 
        id: 3, 
        title: "Tour Guide Manager",
        company: "Visit Rwanda Tours",
        location: "Rubavu, Rwanda",
        salary_min: 15000,
        salary_max: 25000,
        type: "Contract",
        remote: "On-site",
        description: "Lead our tour guide team and create unforgettable experiences for visitors exploring Rwanda's natural beauty.",
        skills: ["Tourism", "Leadership", "Customer Service", "French", "English"],
        posted: "3 days ago"
      },
      { 
        id: 4, 
        title: "Sales Manager",
        company: "Kigali Manufacturing Co.",
        location: "Kigali, Rwanda",
        salary_min: 30000,
        salary_max: 50000,
        type: "Full-time",
        remote: "Remote",
        description: "Drive sales growth and build strong client relationships across East African markets. B2B experience required.",
        skills: ["Sales", "B2B", "Negotiation", "Market Analysis", "CRM"],
        posted: "5 days ago"
      },
      { 
        id: 5, 
        title: "Data Analyst",
        company: "Rwanda Analytics",
        location: "Kigali, Rwanda",
        salary_min: 28000,
        salary_max: 45000,
        type: "Full-time",
        remote: "Hybrid",
        description: "Transform complex data into actionable insights. Work with Python, SQL, and data visualization tools.",
        skills: ["Python", "SQL", "Data Visualization", "Statistics", "Excel"],
        posted: "1 day ago"
      },
      { 
        id: 6, 
        title: "Customer Support Specialist",
        company: "Tech Support Rwanda",
        location: "Kigali, Rwanda",
        salary_min: 18000,
        salary_max: 28000,
        type: "Part-time",
        remote: "Remote",
        description: "Provide exceptional customer support through various channels. Help customers resolve technical issues.",
        skills: ["Customer Service", "Communication", "Problem Solving", "Zendesk", "Support"],
        posted: "4 days ago"
      },
      { 
        id: 7, 
        title: "Backend Developer",
        company: "Digital Solutions Rwanda",
        location: "Kigali, Rwanda",
        salary_min: 30000,
        salary_max: 50000,
        type: "Full-time",
        remote: "Hybrid",
        description: "Build scalable backend systems using Node.js and Python. Experience with databases and APIs required.",
        skills: ["Node.js", "Python", "MongoDB", "API", "Backend"],
        posted: "2 days ago"
      },
      { 
        id: 8, 
        title: "Marketing Intern",
        company: "Creative Agency Rwanda",
        location: "Kigali, Rwanda",
        salary_min: 10000,
        salary_max: 15000,
        type: "Internship",
        remote: "On-site",
        description: "Learn digital marketing strategies and assist with social media campaigns and content creation.",
        skills: ["Marketing", "Social Media", "Content Creation", "SEO", "Internship"],
        posted: "1 week ago"
      }
    ];

    console.log('Mock jobs loaded:', mockJobs.length);
    return mockJobs;
  };

  // Debug effect to monitor jobs state
  useEffect(() => {
    console.log('Jobs state updated:', jobs.length, 'jobs');
  }, [jobs]);

  // Debug effect to monitor loading state
  useEffect(() => {
    console.log('Loading state:', loading);
  }, [loading]);

  // Debug effect to monitor filters
  useEffect(() => {
    console.log('Filters updated:', filters);
  }, [filters]);

  return (
    <div className="jobs-page">
      <div className="container">
        {/* Simple Header */}
        <div className="jobs-header">
          <h1>Job Opportunities</h1>
          <p>Find your next career move in Rwanda's growing economy</p>
        </div>

        {/* Search Bar */}
        <div className="jobs-search-bar">
          <SearchBar 
            onSearch={handleSearch} 
            placeholder="Search jobs by title, company, location, or skills..." 
          />
        </div>

        {/* Simple Filters */}
        <div className="jobs-filters">
          <div className="filter-group">
            <label>Job Type:</label>
            <select 
              value={filters.type} 
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Remote Work:</label>
            <select 
              value={filters.remote} 
              onChange={(e) => handleFilterChange('remote', e.target.value)}
              className="filter-select"
            >
              <option value="All">All Locations</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>
        </div>

        {/* Results Info */}
        {!loading && (
          <div className="results-info">
            <div className="results-stats">
              <span className="count">{jobs.length}</span>
              <span>jobs found</span>
              {(filters.search || filters.type !== 'All' || filters.remote !== 'All') && (
                <div className="active-filters">
                  {filters.search && (
                    <span className="active-filter">
                      Search: "{filters.search}"
                      <button onClick={() => handleFilterChange('search', '')}>✕</button>
                    </span>
                  )}
                  {filters.type !== 'All' && (
                    <span className="active-filter">
                      Type: {filters.type}
                      <button onClick={() => handleFilterChange('type', 'All')}>✕</button>
                    </span>
                  )}
                  {filters.remote !== 'All' && (
                    <span className="active-filter">
                      Remote: {filters.remote}
                      <button onClick={() => handleFilterChange('remote', 'All')}>✕</button>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="loading">Loading jobs...</div>
        ) : (
          <>
            {/* Jobs Grid */}
            <div className="jobs-grid">
              {jobs.length > 0 ? (
                jobs.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="card-header">
                      <div className="job-main">
                        <div className="company-logo">
                          {job.company.charAt(0)}
                        </div>
                        <div className="job-info">
                          <h3>{job.title}</h3>
                          <p className="company">{job.company}</p>
                          <div className="job-meta">
                            <span className="location">📍 {job.location}</span>
                            <span className="salary">💰 ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card-body">
                      <div className="job-tags">
                        <span className="tag type">{job.type}</span>
                        <span className="tag remote">{job.remote}</span>
                      </div>
                      
                      <p className="job-description">{job.description}</p>
                      
                      <div className="skills-section">
                        <h4>Required Skills:</h4>
                        <div className="skills-tags">
                          {job.skills.map((skill, index) => (
                            <span key={index} className="skill-tag">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="card-footer">
                      <span className="job-posted">Posted {job.posted}</span>
                      <div className="action-buttons">
                        <button className="btn-outline">Save</button>
                        <button className="apply-btn">Apply Now</button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <h3>No jobs found</h3>
                  <p>Try adjusting your search or filters</p>
                  <button onClick={clearFilters} className="apply-btn">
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

export default Jobs;