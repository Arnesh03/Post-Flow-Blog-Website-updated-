// Database connection pool for scalability
// Connection pooling allows multiple concurrent database connections
// This is essential for handling high traffic loads

const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// Create connection pool with optimized settings for scalability
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'blog_db',
  
  // Connection pool settings for scalability
  waitForConnections: true,
  connectionLimit: process.env.DB_POOL_LIMIT || 10, // Max connections in pool
  queueLimit: 0, // Unlimited queue
  maxIdle: 10, // Max idle connections
  idleTimeout: 60000, // Close idle connections after 60s
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  
  // Performance optimizations
  multipleStatements: false, // Security: prevent SQL injection via multiple statements
  dateStrings: false, // Return dates as Date objects
  supportBigNumbers: true,
  bigNumberStrings: false,
});

// Test connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connection pool created');
    console.log(`   Pool size: ${process.env.DB_POOL_LIMIT || 10} connections`);
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database pool connection error:', err.message);
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Closing database pool...');
  await pool.end();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Closing database pool...');
  await pool.end();
  process.exit(0);
});

module.exports = pool;

