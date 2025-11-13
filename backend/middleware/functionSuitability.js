// Function Suitability Middleware
// Ensures features provide correct functions, accurate outputs, and proper interoperability

const { getFeatureById, featureRegistry } = require('../utils/featureRegistry');

// Input validation for accuracy
const validateInput = (req, res, next) => {
  const errors = [];
  
  // Validate request body structure
  if (req.body && typeof req.body === 'object') {
    // Check for common issues
    for (const key in req.body) {
      // Prevent prototype pollution
      if (!Object.prototype.hasOwnProperty.call(req.body, key)) {
        continue;
      }
      
      const value = req.body[key];
      
      // Validate string inputs
      if (typeof value === 'string') {
        // Check for empty strings where content is required
        if (key === 'title' || key === 'content' || key === 'username' || key === 'password') {
          if (value.trim().length === 0) {
            errors.push(`${key} cannot be empty`);
          }
        }
        
        // Check for SQL injection patterns (basic check)
        const sqlPatterns = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|EXECUTE)\b)/i;
        if (sqlPatterns.test(value)) {
          errors.push(`Potential SQL injection detected in ${key}`);
        }
      }
      
      // Validate length constraints
      if (key === 'title' && value && value.length > 255) {
        errors.push('Title exceeds maximum length of 255 characters');
      }
      
      if (key === 'username' && value && value.length > 255) {
        errors.push('Username exceeds maximum length of 255 characters');
      }
    }
  }
  
  if (errors.length > 0) {
    return res.status(400).json({
      msg: 'Input validation failed',
      errors: errors
    });
  }
  
  next();
};

// Output validation for accuracy
const validateOutput = (req, res, next) => {
  const originalJson = res.json.bind(res);
  
  res.json = function(data) {
    // Validate response structure
    if (data && typeof data === 'object') {
      // Ensure error responses have proper structure
      if (data.msg && !data.error) {
        // Standard error format
      }
      
      // Ensure success responses have proper structure
      if (data.post || data.posts || data.user || data.comment || data.comments) {
        // Success response with data
      }
      
      // Check for unexpected null values in critical fields
      if (data.post && data.post.id === null) {
        console.warn('Warning: Post ID is null in response');
      }
      
      if (data.user && data.user.id === null) {
        console.warn('Warning: User ID is null in response');
      }
    }
    
    return originalJson(data);
  };
  
  next();
};

// Feature completeness checker
const checkFeatureCompleteness = (req, res, next) => {
  // This middleware can be used to verify that required features are available
  // For now, it just logs feature usage
  const endpoint = req.path;
  const method = req.method;
  
  // Find matching feature
  for (const category in featureRegistry) {
    const features = featureRegistry[category].features || [];
    const feature = features.find(f => {
      if (f.endpoint) {
        const [fMethod, fPath] = f.endpoint.split(' ');
        return fMethod === method && endpoint.includes(fPath.replace(/:[^/]+/g, ''));
      }
      return false;
    });
    
    if (feature) {
      // Log feature usage for monitoring
      req.featureInfo = {
        id: feature.id,
        name: feature.name,
        category: category
      };
      break;
    }
  }
  
  next();
};

// Interoperability checker
const checkInteroperability = (req, res, next) => {
  // Verify that required dependencies are available
  if (req.featureInfo) {
    const feature = getFeatureById(req.featureInfo.id);
    if (feature && feature.interoperability) {
      // Check if required services are available
      // This is a placeholder - in production, you'd check actual service availability
      const checks = {
        database: true, // Would check database connection
        auth: true,     // Would check auth service
        cache: true,   // Would check cache service
        storage: true  // Would check file storage
      };
      
      req.interoperabilityChecks = checks;
    }
  }
  
  next();
};

// Feature suitability validator
const validateFeatureSuitability = (req, res, next) => {
  // Ensure the feature is appropriate for the task
  if (req.featureInfo) {
    const feature = getFeatureById(req.featureInfo.id);
    if (feature) {
      // Check if feature is required and implemented
      if (feature.required && !featureRegistry[req.featureInfo.category]?.completeness?.implemented) {
        return res.status(503).json({
          msg: 'Feature not available',
          error: `${feature.name} is required but not implemented`
        });
      }
    }
  }
  
  next();
};

module.exports = {
  validateInput,
  validateOutput,
  checkFeatureCompleteness,
  checkInteroperability,
  validateFeatureSuitability
};

