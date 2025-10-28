import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';
import MainLayout from './components/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Directory from './pages/Directory';
import Jobs from './pages/Jobs';
import Homepage from './pages/Homepage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Homepage - Special layout (no header/footer in component) */}
          <Route path="/" element={<Homepage />} />
          
          {/* Public routes - only accessible when NOT logged in */}
          <Route path="/login" element={
            <PublicRoute>
              <MainLayout>
                <Login />
              </MainLayout>
            </PublicRoute>
          } />
          
          <Route path="/register" element={
            <PublicRoute>
              <MainLayout>
                <Login />
              </MainLayout>
            </PublicRoute>
          } />

          {/* Public pages with layout */}
          <Route path="/directory" element={
            <MainLayout>
              <Directory />
            </MainLayout>
          } />
          
          <Route path="/jobs" element={
            <MainLayout>
              <Jobs />
            </MainLayout>
          } />

          {/* Protected routes with layout */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          } />

          {/* 404 page with layout */}
          <Route path="*" element={
            <MainLayout>
              <div className="container">
                <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                  <h1>404 - Page Not Found</h1>
                  <p>The page you're looking for doesn't exist.</p>
                  <button 
                    onClick={() => window.location.href = '/'}
                    className="btn-primary"
                    style={{ marginTop: '1rem' }}
                  >
                    Go Home
                  </button>
                </div>
              </div>
            </MainLayout>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
