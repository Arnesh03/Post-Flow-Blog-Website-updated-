const db = require('./models/db');
const fs = require('fs');
const path = require('path');

console.log('Running database migration to add category column...');

// Check if category column already exists
db.query('SHOW COLUMNS FROM posts LIKE "category"', (err, results) => {
  if (err) {
    console.error('Error checking for category column:', err.message);
    process.exit(1);
  }

  if (results.length > 0) {
    console.log('Category column already exists. Migration not needed.');
    db.end();
    process.exit(0);
  }

  // Add category column
  db.query(
    `ALTER TABLE posts ADD COLUMN category VARCHAR(50) DEFAULT 'General' AFTER content`,
    (err) => {
      if (err) {
        console.error('Error adding category column:', err.message);
        db.end();
        process.exit(1);
      }
      console.log('✓ Category column added successfully');

      // Create index
      db.query('CREATE INDEX idx_category ON posts(category)', (err) => {
        if (err) {
          console.error('Error creating index (may already exist):', err.message);
        } else {
          console.log('✓ Index created successfully');
        }

        // Update existing posts
        db.query("UPDATE posts SET category = 'General' WHERE category IS NULL", (err) => {
          if (err) {
            console.error('Error updating existing posts:', err.message);
          } else {
            console.log('✓ Existing posts updated with default category');
          }

          console.log('\n✅ Migration completed successfully!');
          db.end();
          process.exit(0);
        });
      });
    }
  );
});

