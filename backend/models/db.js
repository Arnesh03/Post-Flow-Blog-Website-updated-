const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'blog_db',
});

db.connect(err => {
  if (err) {
    console.error('MySQL connection error:', err.message);
    console.error('Please check your database configuration in .env file');
    process.exit(1);
  }
  console.log('MySQL Connected');
});

// Handle connection errors
db.on('error', (err) => {
  console.error('MySQL error:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.error('Database connection was closed. Attempting to reconnect...');
  } else {
    throw err;
  }
});

module.exports = db;