// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const db = require('../models/db');

// exports.register = (req, res) => {
//   const { username, password } = req.body;
//   bcrypt.hash(password, 10, (err, hashedPassword) => {
//     if (err) return res.status(500).json({ msg: 'Error hashing password' });

//     db.query(
//       'INSERT INTO users (username, password) VALUES (?, ?)',
//       [username, hashedPassword],
//       (err, result) => {
//         if (err) return res.status(400).json({ msg: 'Username already exists' });

//         const token = jwt.sign({ id: result.insertId }, process.env.JWT_SECRET, { expiresIn: '1h' });
//         res.json({ token });
//       }
//     );
//   });
// };

// exports.login = (req, res) => {
//   const { username, password } = req.body;
//   db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
//     if (err || results.length === 0) return res.status(400).json({ msg: 'User not found' });

//     const user = results[0];
//     bcrypt.compare(password, user.password, (err, isMatch) => {
//       if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

//       const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
//       res.json({ token });
//     });
//   });
// };
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');
const pool = require('../models/dbPool'); // Connection pool for scalability

exports.register = (req, res) => {
  const { username, password } = req.body;

  // Input validation
  if (!username || !password) {
    return res.status(400).json({ msg: 'Username and password are required' });
  }

  if (username.trim().length < 3) {
    return res.status(400).json({ msg: 'Username must be at least 3 characters long' });
  }

  if (password.length < 6) {
    return res.status(400).json({ msg: 'Password must be at least 6 characters long' });
  }

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      console.error('Error hashing password:', err);
      return res.status(500).json({ msg: 'Error hashing password' });
    }

    pool.query(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username.trim(), hashedPassword]
    )
      .then(([result]) => {
        const token = jwt.sign({ id: result.insertId, username: username.trim() }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
      })
      .catch((err) => {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ msg: 'Username already exists' });
        }
        console.error('Database error:', err);
        return res.status(500).json({ msg: 'Database error' });
      });
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  // Input validation
  if (!username || !password) {
    return res.status(400).json({ msg: 'Username and password are required' });
  }

  pool.query('SELECT * FROM users WHERE username = ?', [username.trim()])
    .then(([results]) => {
      if (results.length === 0) {
        return res.status(400).json({ msg: 'Invalid credentials' });
      }

      const user = results[0];
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err) {
          console.error('Error comparing passwords:', err);
          return res.status(500).json({ msg: 'Error verifying password' });
        }

        if (!isMatch) {
          return res.status(400).json({ msg: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
      });
    })
    .catch((err) => {
      console.error('Database error:', err);
      return res.status(500).json({ msg: 'Database error' });
    });
};