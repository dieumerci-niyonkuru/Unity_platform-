import React from 'react';
import BusinessCard from '../components/BusinessCard';

const Directory = () => {
  // Sample business data - replace with your actual data
  const businesses = [
    { id: 1, name: "Business One", description: "First business", category: "Tech" },
    { id: 2, name: "Business Two", description: "Second business", category: "Retail" }
  ];

  // Check if businesses data is loaded
  if (!businesses || businesses.length === 0) {
    return (
      <div className="directory">
        <h2>Business Directory</h2>
        <p>No businesses available to display</p>
      </div>
    );
  }

  return (
    <div className="directory">
      <h2>Business Directory</h2>
      <div className="business-list">
        {businesses.map(business => (
          <BusinessCard 
            key={business.id} 
            business={business} 
          />
        ))}
      </div>
    </div>
  );
};

export default Directory;