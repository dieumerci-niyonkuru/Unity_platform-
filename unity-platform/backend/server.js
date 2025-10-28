const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Add detailed error handling at the TOP
process.on('uncaughtException', (error) => {
  console.log('🚨 UNCAUGHT EXCEPTION:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.log('🚨 UNHANDLED REJECTION at:', promise, 'reason:', reason);
});

const app = express();
const PORT = process.env.PORT || 5001;
const JWT_SECRET = process.env.JWT_SECRET || 'unity_platform_jwt_secret_2024_development';

console.log('🔧 Starting server initialization...');

// ==================== MIDDLEWARE CONFIGURATION ====================
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ==================== DATA STORAGE ====================
let users = [];
let businesses = [];
let jobs = [];
let userId = 1;
let businessId = 3;
let jobId = 3;

// Sample initial data
const initializeSampleData = () => {
  businesses = [
    {
      id: 1,
      name: "Rwanda Coffee Co.",
      description: "Premium Rwandan coffee exporter seeking international partnerships",
      category: "Agriculture",
      location: "Kigali",
      contact_email: "contact@rwandacoffee.co.rw",
      website: "https://rwandacoffee.co.rw",
      rating: 4.5,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      name: "Kigali Tech Hub",
      description: "Technology innovation center looking for diaspora expertise",
      category: "Technology", 
      location: "Kigali",
      contact_email: "info@kigalitechhub.rw",
      website: "https://kigalitechhub.rw",
      rating: 4.8,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ];

  jobs = [
    {
      id: 1,
      title: "Full Stack Developer",
      description: "Looking for experienced developer to build e-commerce platform. Requirements: 3+ years experience with React & Node.js",
      company: "Kigali Tech Hub",
      location: "Kigali",
      type: "Full-time",
      salary_range: "$30,000 - $45,000",
      category: "Technology",
      requirements: ["React", "Node.js", "MongoDB", "REST APIs"],
      is_active: true,
      created_at: new Date().toISOString(),
      applications: 12
    },
    {
      id: 2,
      title: "International Marketing Manager",
      description: "Expand our coffee brand to international markets. Experience in FMCG preferred.",
      company: "Rwanda Coffee Co.",
      location: "Remote",
      type: "Full-time",
      salary_range: "$35,000 - $50,000",
      category: "Marketing",
      requirements: ["Digital Marketing", "Market Research", "Brand Management"],
      is_active: true,
      created_at: new Date().toISOString(),
      applications: 8
    }
  ];
};

// Initialize sample data
initializeSampleData();

// ==================== UTILITY FUNCTIONS ====================
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const generateId = (collection) => {
  return Math.max(0, ...collection.map(item => item.id)) + 1;
};

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

// ==================== ROOT & HEALTH ROUTES ====================
app.get('/', (req, res) => {
  console.log('✅ Root route called - server is responding!');
  res.json({
    success: true,
    message: '🌍 Unity Platform API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/api/auth',
      businesses: '/api/businesses',
      jobs: '/api/jobs',
      health: '/api/health'
    },
    documentation: 'Add /api/health for detailed status'
  });
});

app.get('/api/health', (req, res) => {
  console.log('✅ Health check route called');
  const healthCheck = {
    success: true,
    message: '✅ Unity Platform API is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: 'In-memory',
    statistics: {
      users: users.length,
      businesses: businesses.filter(b => b.is_active).length,
      jobs: jobs.filter(j => j.is_active).length
    },
    server: {
      port: PORT,
      node_version: process.version,
      platform: process.platform
    }
  };
  
  res.json(healthCheck);
});

app.get('/api/test', (req, res) => {
  console.log('✅ Test route called');
  res.json({
    success: true,
    message: 'API test endpoint working correctly',
    timestamp: new Date().toISOString()
  });
});

// ==================== AUTHENTICATION ROUTES ====================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, userType } = req.body;
    
    console.log('🔄 Registration attempt:', { name, email, userType });

    // Validation
    if (!name?.trim() || !email?.trim() || !password || !userType) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.email === email.toLowerCase());
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = {
      id: generateId(users),
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      user_type: userType,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    users.push(user);

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        userType: user.user_type 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('✅ User registered successfully:', user.email);

    // Return user without password
    const { password: _, ...userResponse } = user;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: userResponse
    });

  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during registration'
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Find user by email
    const user = users.find(user => 
      user.email === email.toLowerCase() && user.is_active
    );
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email,
        userType: user.user_type 
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('✅ User logged in successfully:', user.email);

    // Return user without password
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: userResponse
    });

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error during login'
    });
  }
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
  try {
    const user = users.find(user => 
      user.id === req.user.userId && user.is_active
    );
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Return user without password
    const { password: _, ...userResponse } = user;

    res.json({
      success: true,
      user: userResponse
    });

  } catch (error) {
    console.error('❌ Auth me error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// ==================== BUSINESS ROUTES ====================
app.get('/api/businesses', (req, res) => {
  try {
    const { category, location, search } = req.query;
    let filteredBusinesses = businesses.filter(b => b.is_active);

    // Apply filters
    if (category) {
      filteredBusinesses = filteredBusinesses.filter(
        b => b.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (location) {
      filteredBusinesses = filteredBusinesses.filter(
        b => b.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredBusinesses = filteredBusinesses.filter(
        b => b.name.toLowerCase().includes(searchLower) ||
             b.description.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      data: filteredBusinesses,
      count: filteredBusinesses.length,
      filters: { category, location, search }
    });

  } catch (error) {
    console.error('❌ Get businesses error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching businesses'
    });
  }
});

app.post('/api/businesses', authenticateToken, (req, res) => {
  try {
    const { name, description, category, location, contact_email, website } = req.body;

    if (!name || !description || !category || !location) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, category, and location are required'
      });
    }

    const newBusiness = {
      id: generateId(businesses),
      name,
      description,
      category,
      location,
      contact_email,
      website,
      rating: 0,
      is_active: true,
      created_by: req.user.userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    businesses.push(newBusiness);

    res.status(201).json({
      success: true,
      message: 'Business created successfully',
      data: newBusiness
    });

  } catch (error) {
    console.error('❌ Create business error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating business'
    });
  }
});

// ==================== JOB ROUTES ====================
app.get('/api/jobs', (req, res) => {
  try {
    const { type, location, category, search } = req.query;
    let filteredJobs = jobs.filter(j => j.is_active);

    // Apply filters
    if (type) {
      filteredJobs = filteredJobs.filter(
        j => j.type.toLowerCase() === type.toLowerCase()
      );
    }

    if (location) {
      filteredJobs = filteredJobs.filter(
        j => j.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (category) {
      filteredJobs = filteredJobs.filter(
        j => j.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredJobs = filteredJobs.filter(
        j => j.title.toLowerCase().includes(searchLower) ||
             j.description.toLowerCase().includes(searchLower) ||
             j.company.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      data: filteredJobs,
      count: filteredJobs.length,
      filters: { type, location, category, search }
    });

  } catch (error) {
    console.error('❌ Get jobs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs'
    });
  }
});

app.post('/api/jobs', authenticateToken, (req, res) => {
  try {
    const { 
      title, 
      description, 
      company, 
      location, 
      type, 
      salary_range, 
      category, 
      requirements 
    } = req.body;

    if (!title || !description || !company || !location || !type) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, company, location, and type are required'
      });
    }

    const newJob = {
      id: generateId(jobs),
      title,
      description,
      company,
      location,
      type,
      salary_range,
      category: category || 'General',
      requirements: requirements || [],
      is_active: true,
      created_by: req.user.userId,
      created_at: new Date().toISOString(),
      applications: 0
    };

    jobs.push(newJob);

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: newJob
    });

  } catch (error) {
    console.error('❌ Create job error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating job'
    });
  }
});

// ==================== ERROR HANDLING ====================
// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
    suggestion: 'Check /api/health for available endpoints'
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('🚨 Global error handler:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { error: error.message })
  });
});

// ==================== SERVER STARTUP ====================
console.log('🔧 All routes configured, starting server...');

try {
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🎯 UNITY PLATFORM API SERVER STARTED SUCCESSFULLY!`);
    console.log(`📍 Local: http://localhost:${PORT}`);
    console.log(`📍 Network: http://0.0.0.0:${PORT}`);
    console.log(`\n✅ AVAILABLE ENDPOINTS:`);
    console.log(`   🔗 GET  http://localhost:${PORT}/ - Root endpoint`);
    console.log(`   🔗 GET  http://localhost:${PORT}/api/health - Health check`);
    console.log(`   🔗 POST http://localhost:${PORT}/api/auth/register - User registration`);
    console.log(`   🔗 POST http://localhost:${PORT}/api/auth/login - User login`);
    console.log(`   🔗 GET  http://localhost:${PORT}/api/auth/me - Get current user`);
    console.log(`   🔗 GET  http://localhost:${PORT}/api/businesses - List businesses`);
    console.log(`   🔗 POST http://localhost:${PORT}/api/businesses - Create business`);
    console.log(`   🔗 GET  http://localhost:${PORT}/api/jobs - List jobs`);
    console.log(`   🔗 POST http://localhost:${PORT}/api/jobs - Create job`);
    console.log(`\n📊 SAMPLE DATA LOADED:`);
    console.log(`   👥 ${users.length} users`);
    console.log(`   🏢 ${businesses.length} businesses`);
    console.log(`   💼 ${jobs.length} jobs`);
    console.log(`\n🚀 READY FOR REQUESTS!`);
    console.log(`\n💡 QUICK TEST: curl http://localhost:${PORT}/api/health`);
    
    // Test the server internally
    const http = require('http');
    const testRequest = http.get(`http://localhost:${PORT}/api/health`, (testRes) => {
      console.log('✅ Internal self-test: Server is responding correctly');
    });
    
    testRequest.on('error', (err) => {
      console.log('❌ Internal self-test failed:', err.message);
    });
  });

  server.on('error', (error) => {
    console.log('❌ SERVER STARTUP ERROR:', error.message);
    if (error.code === 'EADDRINUSE') {
      console.log('💡 Port is already in use. Try: npx kill-port 5001');
    }
  });

} catch (error) {
  console.log('❌ FATAL ERROR STARTING SERVER:', error);
}

console.log('🔄 Server startup process completed');