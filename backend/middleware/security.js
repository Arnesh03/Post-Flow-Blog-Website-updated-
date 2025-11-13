// Security middleware
const helmet = require('helmet');
const express = require('express');

// Configure Helmet for security headers
const helmetConfig = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "http://localhost:5001", "http://localhost:5001/*", "http://localhost:3000", "*"], // Allow all images for now
      connectSrc: ["'self'", "http://localhost:5001"],
    },
  },
  crossOriginEmbedderPolicy: false, // Allow images from localhost
  crossOriginResourcePolicy: false, // Disable CORP to allow images
});

// Request size limits
const jsonParser = express.json({ limit: '1mb' }); // Limit JSON payloads to 1MB
const urlencodedParser = express.urlencoded({ extended: true, limit: '1mb' });

// Request timeout middleware (10 seconds)
const requestTimeout = (timeout = 10000) => {
  return (req, res, next) => {
    req.setTimeout(timeout, () => {
      if (!res.headersSent) {
        res.status(408).json({ msg: 'Request timeout' });
      }
    });
    next();
  };
};

module.exports = {
  helmetConfig,
  jsonParser,
  urlencodedParser,
  requestTimeout,
};

