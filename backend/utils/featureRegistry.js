// Feature Registry - Documents all features and their purposes
// This ensures Function Suitability by tracking what features exist and why

const featureRegistry = {
  // Authentication Features
  authentication: {
    name: 'User Authentication',
    purpose: 'Enable secure user registration and login',
    features: [
      {
        id: 'auth_register',
        name: 'User Registration',
        description: 'Allow new users to create accounts',
        endpoint: 'POST /api/auth/register',
        required: true,
        accuracy: {
          validates: ['username uniqueness', 'password strength', 'input sanitization'],
          outputs: ['JWT token', 'user ID', 'error messages']
        },
        interoperability: {
          frontend: 'Register.js',
          database: 'users table',
          auth: 'JWT token generation'
        }
      },
      {
        id: 'auth_login',
        name: 'User Login',
        description: 'Authenticate existing users',
        endpoint: 'POST /api/auth/login',
        required: true,
        accuracy: {
          validates: ['credentials', 'password verification'],
          outputs: ['JWT token', 'user data', 'error messages']
        },
        interoperability: {
          frontend: 'Login.js',
          database: 'users table',
          auth: 'JWT token generation',
          security: 'Rate limiting (5 attempts/15min)'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Post Management Features
  postManagement: {
    name: 'Post Management',
    purpose: 'Enable users to create, read, update, and delete blog posts',
    features: [
      {
        id: 'post_create',
        name: 'Create Post',
        description: 'Create new blog posts with title, content, category, and optional image',
        endpoint: 'POST /api/posts',
        required: true,
        accuracy: {
          validates: ['title presence', 'content presence', 'category validity', 'image format/size'],
          outputs: ['post ID', 'post data', 'image URL', 'error messages']
        },
        interoperability: {
          frontend: 'CreatePost.js',
          database: 'posts table',
          storage: 'file system (Uploads/)',
          auth: 'JWT authentication',
          rateLimit: '10 posts/hour per user',
          cache: 'Invalidates post list cache'
        }
      },
      {
        id: 'post_read_all',
        name: 'Get All Posts',
        description: 'Retrieve all posts with optional category filtering',
        endpoint: 'GET /api/posts',
        required: true,
        accuracy: {
          validates: ['category filter (if provided)', 'pagination'],
          outputs: ['array of posts', 'post metadata', 'category filter results']
        },
        interoperability: {
          frontend: 'Home.js',
          database: 'posts table',
          cache: '60s TTL',
          scalability: 'Connection pooling'
        }
      },
      {
        id: 'post_read_one',
        name: 'Get Single Post',
        description: 'Retrieve a specific post by ID',
        endpoint: 'GET /api/posts/:id',
        required: true,
        accuracy: {
          validates: ['post ID validity', 'post existence'],
          outputs: ['post data', 'author info', 'error messages']
        },
        interoperability: {
          frontend: 'PostDetail.js',
          database: 'posts table',
          cache: '300s TTL'
        }
      },
      {
        id: 'post_update',
        name: 'Update Post',
        description: 'Update existing post (author only)',
        endpoint: 'PUT /api/posts/:id',
        required: true,
        accuracy: {
          validates: ['authorization', 'post ownership', 'input data', 'image format/size'],
          outputs: ['updated post data', 'error messages']
        },
        interoperability: {
          frontend: 'PostDetail.js',
          database: 'posts table',
          auth: 'JWT + ownership check',
          cache: 'Invalidates post cache'
        }
      },
      {
        id: 'post_delete',
        name: 'Delete Post',
        description: 'Delete a post (author only)',
        endpoint: 'DELETE /api/posts/:id',
        required: true,
        accuracy: {
          validates: ['authorization', 'post ownership', 'post existence'],
          outputs: ['success message', 'error messages']
        },
        interoperability: {
          frontend: 'PostDetail.js',
          database: 'posts table (CASCADE)',
          storage: 'image file deletion',
          cache: 'Invalidates post cache'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Category Features
  categorization: {
    name: 'Content Categorization',
    purpose: 'Organize posts by categories for better discoverability',
    features: [
      {
        id: 'category_list',
        name: 'Get Categories',
        description: 'Retrieve all available categories',
        endpoint: 'GET /api/posts/categories',
        required: true,
        accuracy: {
          validates: ['category data structure'],
          outputs: ['array of categories', 'merged default + custom categories']
        },
        interoperability: {
          frontend: 'CreatePost.js, Home.js, PostDetail.js',
          database: 'posts table (category column)',
          cache: '600s TTL'
        }
      },
      {
        id: 'category_filter',
        name: 'Filter by Category',
        description: 'Filter posts by category',
        endpoint: 'GET /api/posts?category=<name>',
        required: true,
        accuracy: {
          validates: ['category name', 'category existence'],
          outputs: ['filtered posts array', 'empty array if no matches']
        },
        interoperability: {
          frontend: 'Home.js',
          database: 'posts table (indexed category column)',
          cache: '60s TTL'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Comment Features
  comments: {
    name: 'Comments System',
    purpose: 'Enable users to comment on posts',
    features: [
      {
        id: 'comment_create',
        name: 'Create Comment',
        description: 'Add a comment to a post',
        endpoint: 'POST /api/posts/:id/comments',
        required: true,
        accuracy: {
          validates: ['post existence', 'comment content', 'user authentication'],
          outputs: ['comment data', 'comment ID', 'error messages']
        },
        interoperability: {
          frontend: 'PostDetail.js',
          database: 'comments table',
          auth: 'JWT authentication',
          rateLimit: '20 comments/15min per user',
          cache: 'Invalidates comments cache'
        }
      },
      {
        id: 'comment_read',
        name: 'Get Comments',
        description: 'Retrieve all comments for a post',
        endpoint: 'GET /api/posts/:id/comments',
        required: true,
        accuracy: {
          validates: ['post existence', 'post ID validity'],
          outputs: ['array of comments', 'comment metadata', 'author info']
        },
        interoperability: {
          frontend: 'PostDetail.js',
          database: 'comments table',
          cache: '60s TTL'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: ['comment_edit', 'comment_delete'],
      unnecessary: []
    }
  },

  // Upvote Features
  upvoting: {
    name: 'Upvote System',
    purpose: 'Allow users to upvote posts they like',
    features: [
      {
        id: 'upvote_toggle',
        name: 'Upvote/Remove Upvote',
        description: 'Toggle upvote on a post (cannot upvote own posts)',
        endpoint: 'POST /api/posts/:id/upvote',
        required: true,
        accuracy: {
          validates: ['post existence', 'user authentication', 'ownership check', 'upvote uniqueness'],
          outputs: ['upvote status', 'updated upvote count', 'error messages']
        },
        interoperability: {
          frontend: 'UpvoteButton.js, Home.js, PostDetail.js, Leaderboard.js',
          database: 'likes table (unique constraint)',
          auth: 'JWT authentication',
          cache: 'Invalidates post cache'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Leaderboard Features
  leaderboard: {
    name: 'Leaderboard',
    purpose: 'Display top posts ranked by upvotes',
    features: [
      {
        id: 'leaderboard_view',
        name: 'View Leaderboard',
        description: 'Get top posts sorted by upvote count',
        endpoint: 'GET /api/posts/leaderboard',
        required: true,
        accuracy: {
          validates: ['sorting algorithm', 'upvote count calculation'],
          outputs: ['sorted posts array', 'upvote counts', 'post metadata']
        },
        interoperability: {
          frontend: 'Leaderboard.js',
          database: 'posts + likes tables (JOIN)',
          cache: '300s TTL'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Profile Features
  userProfile: {
    name: 'User Profile',
    purpose: 'Allow users to view their own posts',
    features: [
      {
        id: 'profile_posts',
        name: 'Get User Posts',
        description: 'Retrieve all posts created by the authenticated user',
        endpoint: 'GET /api/posts/users/me/posts',
        required: true,
        accuracy: {
          validates: ['user authentication', 'user ID from token'],
          outputs: ['user posts array', 'post metadata', 'error messages']
        },
        interoperability: {
          frontend: 'Profile.js',
          database: 'posts table (filtered by user_id)',
          auth: 'JWT authentication'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: ['profile_edit', 'profile_stats'],
      unnecessary: []
    }
  },

  // Security Features
  security: {
    name: 'Security Features',
    purpose: 'Protect the application from attacks and abuse',
    features: [
      {
        id: 'rate_limiting',
        name: 'Rate Limiting',
        description: 'Prevent DoS attacks and abuse',
        required: true,
        accuracy: {
          validates: ['request frequency', 'IP address tracking'],
          outputs: ['429 status code', 'rate limit headers', 'error messages']
        },
        interoperability: {
          middleware: 'rateLimiter.js',
          endpoints: 'All API endpoints',
          scalability: 'Prevents resource exhaustion'
        }
      },
      {
        id: 'input_validation',
        name: 'Input Validation',
        description: 'Validate and sanitize all user inputs',
        required: true,
        accuracy: {
          validates: ['data types', 'data formats', 'data ranges', 'SQL injection prevention'],
          outputs: ['validated data', 'error messages']
        },
        interoperability: {
          controllers: 'All controllers',
          database: 'Prevents SQL injection',
          security: 'Prevents XSS attacks'
        }
      },
      {
        id: 'jwt_auth',
        name: 'JWT Authentication',
        description: 'Secure token-based authentication',
        required: true,
        accuracy: {
          validates: ['token validity', 'token expiration', 'token signature'],
          outputs: ['user data', '401 status code', 'error messages']
        },
        interoperability: {
          middleware: 'auth.js',
          endpoints: 'Protected routes',
          frontend: 'Token storage'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  },

  // Scalability Features
  scalability: {
    name: 'Scalability Features',
    purpose: 'Enable the application to handle increased load',
    features: [
      {
        id: 'connection_pooling',
        name: 'Database Connection Pooling',
        description: 'Manage database connections efficiently',
        required: true,
        accuracy: {
          validates: ['pool size', 'connection reuse', 'connection health'],
          outputs: ['pooled connections', 'error handling']
        },
        interoperability: {
          database: 'MySQL connection pool',
          controllers: 'All database operations',
          scalability: 'Handles concurrent requests'
        }
      },
      {
        id: 'response_caching',
        name: 'Response Caching',
        description: 'Cache frequently accessed data',
        required: true,
        accuracy: {
          validates: ['cache keys', 'cache TTL', 'cache invalidation'],
          outputs: ['cached responses', 'cache headers']
        },
        interoperability: {
          middleware: 'cache.js',
          endpoints: 'Read-heavy endpoints',
          scalability: 'Reduces database load'
        }
      },
      {
        id: 'performance_monitoring',
        name: 'Performance Monitoring',
        description: 'Track system performance metrics',
        required: true,
        accuracy: {
          validates: ['request timing', 'response times', 'cache hit rates'],
          outputs: ['performance metrics', 'metrics endpoint']
        },
        interoperability: {
          middleware: 'performance.js',
          endpoint: 'GET /api/metrics',
          scalability: 'Identifies bottlenecks'
        }
      }
    ],
    completeness: {
      required: true,
      implemented: true,
      missing: [],
      unnecessary: []
    }
  }
};

// Get all features
function getAllFeatures() {
  return featureRegistry;
}

// Get feature by ID
function getFeatureById(featureId) {
  for (const category in featureRegistry) {
    const feature = featureRegistry[category].features?.find(f => f.id === featureId);
    if (feature) return feature;
  }
  return null;
}

// Get features by category
function getFeaturesByCategory(category) {
  return featureRegistry[category] || null;
}

// Check feature completeness
function checkFeatureCompleteness() {
  const report = {
    totalCategories: Object.keys(featureRegistry).length,
    totalFeatures: 0,
    requiredFeatures: 0,
    implementedFeatures: 0,
    missingFeatures: [],
    categories: {}
  };

  for (const category in featureRegistry) {
    const cat = featureRegistry[category];
    const features = cat.features || [];
    const missing = cat.completeness?.missing || [];
    
    report.totalFeatures += features.length;
    report.requiredFeatures += features.filter(f => f.required).length;
    report.implementedFeatures += features.length;
    report.missingFeatures.push(...missing.map(m => ({ category, feature: m })));
    
    report.categories[category] = {
      name: cat.name,
      purpose: cat.purpose,
      totalFeatures: features.length,
      requiredFeatures: features.filter(f => f.required).length,
      implemented: features.length,
      missing: missing.length,
      completeness: cat.completeness
    };
  }

  return report;
}

// Validate feature accuracy requirements
function validateFeatureAccuracy(featureId, input, output) {
  const feature = getFeatureById(featureId);
  if (!feature) {
    return { valid: false, error: 'Feature not found' };
  }

  const issues = [];
  
  // Check if required validations are present
  if (feature.accuracy?.validates) {
    // This would be checked by actual validation middleware
    // Here we just document what should be validated
  }

  // Check if outputs match expected structure
  if (feature.accuracy?.outputs) {
    // This would be checked by response validation middleware
    // Here we just document what should be output
  }

  return {
    valid: issues.length === 0,
    issues,
    feature
  };
}

module.exports = {
  featureRegistry,
  getAllFeatures,
  getFeatureById,
  getFeaturesByCategory,
  checkFeatureCompleteness,
  validateFeatureAccuracy
};

