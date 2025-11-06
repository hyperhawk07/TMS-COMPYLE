const http = require('http');

const PORT = 3001;

// Simple API responses
const apiRoutes = {
  '/api': {
    method: 'GET',
    response: {
      success: true,
      message: 'T.M.S Backend API is running',
      version: '1.0.0',
      environment: 'development',
      endpoints: {
        auth: {
          'POST /api/auth/login': 'User login',
          'GET /api/auth/profile': 'Get user profile',
          'POST /api/auth/logout': 'User logout',
        },
        health: {
          'GET /api/health': 'Health check',
        },
      },
      timestamp: new Date().toISOString(),
    },
  },
  '/api/health': {
    method: 'GET',
    response: {
      success: true,
      message: 'Backend is healthy',
      status: 'running',
      timestamp: new Date().toISOString(),
    },
  },
  '/api/auth/login': {
    method: 'POST',
    response: {
      success: true,
      data: {
        user: {
          id: '1',
          email: 'user@demo.com',
          firstName: 'Demo',
          lastName: 'User',
          role: { name: 'employee', hierarchyLevel: 0 },
          client: { name: 'Demo Company', domain: 'demo.com' },
        },
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        },
      },
      message: 'Login successful',
    },
  },
};

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  console.log(`${req.method} ${req.url}`);

  // Handle API routes
  const route = apiRoutes[req.url];

  if (route) {
    if (route.method === req.method || (route.method === 'GET' && req.method === 'POST')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(route.response));
    } else {
      res.writeHead(405, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Method not allowed' }));
    }
  } else {
    // 404 - Route not found
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      success: false,
      error: 'Route not found',
      availableRoutes: Object.keys(apiRoutes)
    }));
  }
});

server.listen(PORT, () => {
  console.log(`🚀 Backend API server running at http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
  console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use.`);
  } else {
    console.error('❌ Backend server error:', error);
  }
});