import React from 'react';
import { Navigate } from 'react-router-dom';
import { apiService } from '../services/api';

const PublicRoute = ({ children }) => {
  const isAuthenticated = apiService.isAuthenticated();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

export default PublicRoute;