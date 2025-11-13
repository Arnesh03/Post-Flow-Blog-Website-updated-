// Feature Registry API Routes
// Provides endpoints to query feature information for Function Suitability

const express = require('express');
const router = express.Router();
const {
  getAllFeatures,
  getFeatureById,
  getFeaturesByCategory,
  checkFeatureCompleteness
} = require('../utils/featureRegistry');

// Get all features
router.get('/', (req, res) => {
  try {
    const features = getAllFeatures();
    res.json({
      success: true,
      features: features,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'Failed to retrieve features',
      error: error.message
    });
  }
});

// Get feature by ID
router.get('/:featureId', (req, res) => {
  try {
    const feature = getFeatureById(req.params.featureId);
    if (feature) {
      res.json({
        success: true,
        feature: feature
      });
    } else {
      res.status(404).json({
        success: false,
        msg: 'Feature not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'Failed to retrieve feature',
      error: error.message
    });
  }
});

// Get features by category
router.get('/category/:category', (req, res) => {
  try {
    const category = req.params.category;
    const features = getFeaturesByCategory(category);
    if (features) {
      res.json({
        success: true,
        category: category,
        features: features
      });
    } else {
      res.status(404).json({
        success: false,
        msg: 'Category not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'Failed to retrieve category features',
      error: error.message
    });
  }
});

// Get feature completeness report
router.get('/completeness/report', (req, res) => {
  try {
    const report = checkFeatureCompleteness();
    res.json({
      success: true,
      report: report,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: 'Failed to generate completeness report',
      error: error.message
    });
  }
});

module.exports = router;

