// Performance metrics endpoint for scalability monitoring
const express = require('express');
const { getMetrics } = require('../middleware/performance');

const router = express.Router();

// Get performance metrics (for monitoring scalability)
router.get('/', (req, res) => {
  const metrics = getMetrics();
  res.json(metrics);
});

module.exports = router;

