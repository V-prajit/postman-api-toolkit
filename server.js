const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

// Import routes
const healthRoutes = require('./routes/health');
const echoRoutes = require('./routes/echo');
const usersRoutes = require('./routes/users');

// Import middleware
const requestLogger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(requestLogger);

// Routes
app.use('/health', healthRoutes);
app.use('/echo', echoRoutes);
app.use('/users', usersRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Postman API Toolkit',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      echo: '/echo',
      users: '/users',
      docs: 'See /docs/API.md'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`,
    availableEndpoints: ['/health', '/echo', '/users']
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Postman API Toolkit running on http://localhost:${PORT}`);
  console.log(`📚 View endpoints at http://localhost:${PORT}/`);
});

module.exports = app;
