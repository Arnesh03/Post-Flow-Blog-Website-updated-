// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const authRoutes = require('./routes/auth');
// const postRoutes = require('./routes/posts');

// dotenv.config();

// const app = express();
// app.use(cors({ origin: 'http://localhost:3000' })); // Allow frontend
// app.use(express.json()); // Parse JSON bodies

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/posts', postRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const userRoutes = require('./routes/users');
const metricsRoutes = require('./routes/metrics');
const featuresRoutes = require('./routes/features');
const path = require('path');
const fs = require('fs');
const { helmetConfig, jsonParser, urlencodedParser, requestTimeout } = require('./middleware/security');
const { apiLimiter } = require('./middleware/rateLimiter');
const { performanceMonitor } = require('./middleware/performance');
const { validateInput, validateOutput, checkFeatureCompleteness, checkInteroperability, validateFeatureSuitability } = require('./middleware/functionSuitability');

dotenv.config();

const app = express();

// CORS configuration (must be before other middleware for static files)
app.use(cors({ origin: 'http://localhost:3000' }));

// Ensure Uploads directory exists
const uploadsDir = path.join(__dirname, 'Uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve static images (before security middleware to avoid CSP blocking)
app.use('/uploads', express.static(path.join(__dirname, 'Uploads'), {
  setHeaders: (res, filePath) => {
    // Allow CORS for images - allow all origins for images
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    // Set proper content type
    if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) {
      res.setHeader('Content-Type', 'image/jpeg');
    } else if (filePath.endsWith('.png')) {
      res.setHeader('Content-Type', 'image/png');
    }
  }
}));

// Security middleware (after static files)
app.use(helmetConfig);
app.use(requestTimeout(10000)); // 10 second timeout

// Performance monitoring (for scalability metrics)
app.use(performanceMonitor);

// Body parsing with size limits
app.use(jsonParser);
app.use(urlencodedParser);

// Function Suitability middleware (for accuracy and completeness)
app.use('/api', checkFeatureCompleteness);
app.use('/api', checkInteroperability);
app.use('/api', validateFeatureSuitability);
app.use('/api', validateInput);
app.use('/api', validateOutput);

// Global rate limiting
app.use('/api', apiLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/users', userRoutes); // User profile routes
app.use('/api/metrics', metricsRoutes); // Performance metrics for scalability monitoring
app.use('/api/features', featuresRoutes); // Feature registry for Function Suitability

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));