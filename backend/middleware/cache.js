// Distributed caching middleware for scalability
// Supports both Redis (production) and in-memory cache (development)

let cache = null;
let cacheType = 'memory'; // 'redis' or 'memory'

// Initialize cache based on environment
function initCache() {
  if (process.env.REDIS_URL || process.env.REDIS_HOST) {
    try {
      const redis = require('redis');
      const client = redis.createClient({
        url: process.env.REDIS_URL,
        host: process.env.REDIS_HOST || 'localhost',
        port: process.env.REDIS_PORT || 6379,
        password: process.env.REDIS_PASSWORD,
      });

      client.on('error', (err) => {
        console.error('Redis Client Error:', err);
        // Fallback to memory cache
        cacheType = 'memory';
        cache = new Map();
      });

      client.connect().then(() => {
        console.log('✅ Redis cache connected');
        cacheType = 'redis';
        cache = client;
      }).catch((err) => {
        console.warn('⚠️ Redis connection failed, using memory cache:', err.message);
        cacheType = 'memory';
        cache = new Map();
      });
    } catch (err) {
      console.warn('⚠️ Redis not available, using memory cache');
      cacheType = 'memory';
      cache = new Map();
    }
  } else {
    // Use in-memory cache for development
    cacheType = 'memory';
    cache = new Map();
    console.log('📦 Using in-memory cache (set REDIS_URL for distributed caching)');
  }
}

// Initialize on module load
initCache();

// Cache middleware factory
function cacheMiddleware(ttl = 300) {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const key = `cache:${req.originalUrl}`;

    try {
      let cachedData = null;

      if (cacheType === 'redis' && cache) {
        cachedData = await cache.get(key);
        if (cachedData) {
          cachedData = JSON.parse(cachedData);
        }
      } else if (cacheType === 'memory' && cache) {
        const cached = cache.get(key);
        if (cached && cached.expires > Date.now()) {
          cachedData = cached.data;
        } else if (cached) {
          cache.delete(key); // Remove expired entry
        }
      }

      if (cachedData) {
        res.setHeader('X-Cache', 'HIT');
        return res.json(cachedData);
      }

      // Store original json method
      const originalJson = res.json.bind(res);

      // Override json method to cache response
      res.json = function (data) {
        if (cacheType === 'redis' && cache) {
          cache.setEx(key, ttl, JSON.stringify(data)).catch(err => {
            console.error('Cache set error:', err);
          });
        } else if (cacheType === 'memory' && cache) {
          cache.set(key, {
            data: data,
            expires: Date.now() + (ttl * 1000)
          });
        }

        res.setHeader('X-Cache', 'MISS');
        return originalJson(data);
      };

      next();
    } catch (error) {
      console.error('Cache middleware error:', error);
      next(); // Continue without caching on error
    }
  };
}

// Cache invalidation helper
async function invalidateCache(pattern) {
  try {
    if (cacheType === 'redis' && cache) {
      const keys = await cache.keys(`cache:${pattern}*`);
      if (keys.length > 0) {
        await cache.del(keys);
      }
    } else if (cacheType === 'memory' && cache) {
      const keysToDelete = [];
      for (const key of cache.keys()) {
        if (key.includes(pattern)) {
          keysToDelete.push(key);
        }
      }
      keysToDelete.forEach(key => cache.delete(key));
    }
  } catch (error) {
    console.error('Cache invalidation error:', error);
  }
}

// Clear all cache
async function clearCache() {
  try {
    if (cacheType === 'redis' && cache) {
      await cache.flushDb();
    } else if (cacheType === 'memory' && cache) {
      cache.clear();
    }
  } catch (error) {
    console.error('Cache clear error:', error);
  }
}

module.exports = {
  cacheMiddleware,
  invalidateCache,
  clearCache,
  getCacheType: () => cacheType,
};

