const API_BASE_URL = '/api'; // Changed to use proxy

export const apiService = {
  // ==================== AUTHENTICATION ====================
  
  // Register new user
  register: async (userData) => {
    try {
      console.log('🔄 Starting registration...');
      console.log('📨 Sending request to:', `${API_BASE_URL}/auth/register`);
      
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      console.log('📨 Response status:', response.status);

      const data = await response.json();
      console.log('📨 Response data:', data);
      
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }
      
      console.log('✅ Registration successful!');
      
      // Store token and user data
      if (data.token && data.user) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      console.error('❌ Registration error:', error);
      
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Cannot connect to server. Please make sure backend is running on port 5001.');
      }
      
      throw error;
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      console.log('🔄 Starting login...');
      console.log('📨 Sending request to:', `${API_BASE_URL}/auth/login`);
      
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      console.log('📨 Response status:', response.status);
      
      const data = await response.json();
      console.log('📨 Response data:', data);
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      
      // Store token and user data
      if (data.token && data.user) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      return data;
    } catch (error) {
      console.error('❌ Login error:', error);
      
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Cannot connect to server. Please check if backend is running.');
      }
      
      throw error;
    }
  },

  // Get current user from token
  getCurrentUser: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;

      console.log('🔄 Getting current user from:', `${API_BASE_URL}/auth/me`);
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();
      
      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.user));
        return data.user;
      }
      return null;
    } catch (error) {
      console.error('Get user error:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return null;
    }
  },

  // Get current user from localStorage (synchronous)
  getCurrentUserSync: () => {
    try {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error parsing user data:', error);
      return null;
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },

  // Get token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // ==================== BUSINESSES ====================

  // Get all businesses
  getBusinesses: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = `${API_BASE_URL}/businesses?${queryParams}`;
      console.log('🔄 Fetching businesses from:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('Error fetching businesses:', error);
      throw error;
    }
  },

  // Get business by ID
  getBusiness: async (businessId) => {
    try {
      const url = `${API_BASE_URL}/businesses/${businessId}`;
      console.log('🔄 Fetching business from:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('Error fetching business:', error);
      throw error;
    }
  },

  // ==================== JOBS ====================

  // Get all jobs
  getJobs: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const url = `${API_BASE_URL}/jobs?${queryParams}`;
      console.log('🔄 Fetching jobs from:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        // Ensure all jobs have skills array
        const safeData = data.data.map(job => ({
          ...job,
          skills: job.skills || []
        }));
        return safeData;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
      throw error;
    }
  },

  // Get job by ID
  getJob: async (jobId) => {
    try {
      const url = `${API_BASE_URL}/jobs/${jobId}`;
      console.log('🔄 Fetching job from:', url);
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        return data.data;
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error('Error fetching job:', error);
      throw error;
    }
  },

  // ==================== UTILITY METHODS ====================

  // Check if backend is reachable
  checkBackendHealth: async () => {
    try {
      console.log('🔄 Checking backend health at:', `${API_BASE_URL}/health`);
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      return data.success === true;
    } catch (error) {
      console.error('Backend health check failed:', error);
      return false;
    }
  },

  // Test backend connection (simple version)
  testConnection: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const data = await response.json();
      return {
        connected: data.success === true,
        message: data.message || 'Backend is reachable'
      };
    } catch (error) {
      return {
        connected: false,
        message: `Cannot connect to backend: ${error.message}`
      };
    }
  },

  // Clear all stored data
  clearStorage: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

export default apiService;