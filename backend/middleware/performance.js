// Performance monitoring middleware for scalability
// Tracks response times, database query times, and system metrics

const performanceMetrics = {
  requests: {
    total: 0,
    byEndpoint: {},
    averageResponseTime: 0,
    responseTimes: []
  },
  database: {
    totalQueries: 0,
    averageQueryTime: 0,
    queryTimes: []
  },
  cache: {
    hits: 0,
    misses: 0,
    hitRate: 0
  }
};

// Performance monitoring middleware
function performanceMonitor(req, res, next) {
  const startTime = Date.now();
  const endpoint = `${req.method} ${req.route?.path || req.path}`;

  // Track request
  performanceMetrics.requests.total++;
  if (!performanceMetrics.requests.byEndpoint[endpoint]) {
    performanceMetrics.requests.byEndpoint[endpoint] = {
      count: 0,
      totalTime: 0,
      averageTime: 0
    };
  }

  // Override res.json to track response time
  const originalJson = res.json.bind(res);
  res.json = function(data) {
    const responseTime = Date.now() - startTime;
    
    // Update metrics
    performanceMetrics.requests.responseTimes.push(responseTime);
    if (performanceMetrics.requests.responseTimes.length > 1000) {
      performanceMetrics.requests.responseTimes.shift(); // Keep last 1000
    }
    
    const avgResponseTime = performanceMetrics.requests.responseTimes.reduce((a, b) => a + b, 0) / 
                           performanceMetrics.requests.responseTimes.length;
    performanceMetrics.requests.averageResponseTime = avgResponseTime;

    // Update endpoint-specific metrics
    const endpointMetrics = performanceMetrics.requests.byEndpoint[endpoint];
    endpointMetrics.count++;
    endpointMetrics.totalTime += responseTime;
    endpointMetrics.averageTime = endpointMetrics.totalTime / endpointMetrics.count;

    // Add performance headers
    res.setHeader('X-Response-Time', `${responseTime}ms`);
    res.setHeader('X-Avg-Response-Time', `${Math.round(avgResponseTime)}ms`);

    return originalJson(data);
  };

  next();
}

// Database query performance tracking
function trackQuery(query, startTime) {
  const queryTime = Date.now() - startTime;
  
  performanceMetrics.database.totalQueries++;
  performanceMetrics.database.queryTimes.push(queryTime);
  
  if (performanceMetrics.database.queryTimes.length > 1000) {
    performanceMetrics.database.queryTimes.shift();
  }
  
  const avgQueryTime = performanceMetrics.database.queryTimes.reduce((a, b) => a + b, 0) / 
                      performanceMetrics.database.queryTimes.length;
  performanceMetrics.database.averageQueryTime = avgQueryTime;
}

// Cache performance tracking
function trackCacheHit() {
  performanceMetrics.cache.hits++;
  updateCacheHitRate();
}

function trackCacheMiss() {
  performanceMetrics.cache.misses++;
  updateCacheHitRate();
}

function updateCacheHitRate() {
  const total = performanceMetrics.cache.hits + performanceMetrics.cache.misses;
  if (total > 0) {
    performanceMetrics.cache.hitRate = (performanceMetrics.cache.hits / total) * 100;
  }
}

// Get performance metrics
function getMetrics() {
  return {
    ...performanceMetrics,
    timestamp: new Date().toISOString()
  };
}

// Reset metrics
function resetMetrics() {
  performanceMetrics.requests = {
    total: 0,
    byEndpoint: {},
    averageResponseTime: 0,
    responseTimes: []
  };
  performanceMetrics.database = {
    totalQueries: 0,
    averageQueryTime: 0,
    queryTimes: []
  };
  performanceMetrics.cache = {
    hits: 0,
    misses: 0,
    hitRate: 0
  };
}

module.exports = {
  performanceMonitor,
  trackQuery,
  trackCacheHit,
  trackCacheMiss,
  getMetrics,
  resetMetrics
};

