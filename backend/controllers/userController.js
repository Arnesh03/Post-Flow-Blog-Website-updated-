// User profile controller
const pool = require('../models/dbPool');
const fs = require('fs');
const path = require('path');

// Get user profile
exports.getProfile = (req, res) => {
  const user_id = req.user.id;

  pool.query(
    'SELECT id, username, profile_image, created_at FROM users WHERE id = ?',
    [user_id]
  )
    .then(([results]) => {
      if (results.length === 0) {
        return res.status(404).json({ msg: 'User not found' });
      }
      res.json(results[0]);
    })
    .catch((err) => {
      console.error('Error fetching user profile:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

// Update profile image
exports.updateProfileImage = (req, res) => {
  const user_id = req.user.id;
  const image = req.file ? req.file.filename : null;

  if (!image) {
    return res.status(400).json({ msg: 'No image file provided' });
  }

  // Get current profile image
  pool.query('SELECT profile_image FROM users WHERE id = ?', [user_id])
    .then(([results]) => {
      if (results.length === 0) {
        // Delete uploaded file if user doesn't exist
        if (image) {
          const imagePath = path.join(__dirname, '../Uploads', image);
          fs.unlink(imagePath, (err) => {
            if (err) console.error('Error deleting uploaded file:', err);
          });
        }
        return res.status(404).json({ msg: 'User not found' });
      }

      const oldImage = results[0].profile_image;

      // Update profile image
      return pool.query(
        'UPDATE users SET profile_image = ? WHERE id = ?',
        [image, user_id]
      )
        .then(() => {
          // Delete old profile image if it exists
          if (oldImage) {
            const oldImagePath = path.join(__dirname, '../Uploads', oldImage);
            fs.unlink(oldImagePath, (err) => {
              if (err && err.code !== 'ENOENT') {
                console.error('Error deleting old profile image:', err);
              }
            });
          }
          res.json({ 
            msg: 'Profile image updated successfully',
            profile_image: image
          });
        });
    })
    .catch((err) => {
      console.error('Error updating profile image:', err.message);
      // Delete uploaded file on error
      if (image) {
        const imagePath = path.join(__dirname, '../Uploads', image);
        fs.unlink(imagePath, (err) => {
          if (err) console.error('Error deleting uploaded file:', err);
        });
      }
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

// Remove profile image
exports.removeProfileImage = (req, res) => {
  const user_id = req.user.id;

  pool.query('SELECT profile_image FROM users WHERE id = ?', [user_id])
    .then(([results]) => {
      if (results.length === 0) {
        return res.status(404).json({ msg: 'User not found' });
      }

      const oldImage = results[0].profile_image;

      // Remove profile image from database
      return pool.query(
        'UPDATE users SET profile_image = NULL WHERE id = ?',
        [user_id]
      )
        .then(() => {
          // Delete image file if it exists
          if (oldImage) {
            const oldImagePath = path.join(__dirname, '../Uploads', oldImage);
            fs.unlink(oldImagePath, (err) => {
              if (err && err.code !== 'ENOENT') {
                console.error('Error deleting profile image:', err);
              }
            });
          }
          res.json({ msg: 'Profile image removed successfully' });
        });
    })
    .catch((err) => {
      console.error('Error removing profile image:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

