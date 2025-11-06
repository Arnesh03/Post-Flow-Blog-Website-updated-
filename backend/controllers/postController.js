// const db = require('../models/db');

// exports.getPosts = (req, res) => {
//   db.query('SELECT * FROM posts', (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)',
//     [title, content, user_id],
//     (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query('SELECT * FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     res.json(results[0]);
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ id: result.insertId, content });
//     }
//   );
// };
// const db = require('../models/db');

// exports.getPosts = (req, res) => {
//   db.query('SELECT * FROM posts', (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query('SELECT * FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     res.json(results[0]);
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ id: result.insertId, content });
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query('SELECT id, title, content, user_id, image FROM posts', (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query('SELECT id, title, content, user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     res.json(results[0]);
//   });
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ id: result.insertId, content });
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found' });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error' });
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) return res.status(500).json({ msg: 'Database error' });
//       res.json(results);
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//     if (results[0].user_id !== user_id) return res.status(403).json({ msg: 'Unauthorized' });

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) return res.status(500).json({ msg: 'Database error', error: err.message });
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching user posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log(`Fetched posts for user ${user_id}:`, results);
//       res.json(results);
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes_count,
//             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err || results.length === 0) {
//         console.error('Error fetching post:', err ? err.message : 'Post not found');
//         return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) {
//       console.error('Error fetching post for update:', err ? err.message : 'Post not found');
//       return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err || results.length === 0) {
//       console.error('Error fetching post for delete:', err ? err.message : 'Post not found');
//       return res.status(404).json({ msg: 'Post not found', error: err ? err.message : null });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   console.log('Fetching user posts for user_id:', user_id);
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching user posts:', err.message, err);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log(`Fetched posts for user ${user_id}:`, results);
//       res.json(results);
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (results.length === 0) {
//         console.error('Post not found for id:', req.params.id);
//         return res.status(404).json({ msg: 'Post not found' });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for update:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for delete:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   console.log('Fetching user posts for user_id:', user_id);
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching user posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log(`Fetched posts for user ${user_id}:`, results);
//       res.json(results); // Return results even if empty
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (results.length === 0) {
//         console.error('Post not found for id:', req.params.id);
//         return res.status(404).json({ msg: 'Post not found' });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for update:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for delete:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   console.log('Fetching user posts for user_id:', user_id);
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching user posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log(`Fetched posts for user ${user_id}:`, results);
//       res.json(results); // Return results even if empty
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (results.length === 0) {
//         console.error('Post not found for id:', req.params.id);
//         return res.status(404).json({ msg: 'Post not found' });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for update:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for delete:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (results.length === 0) {
//         console.error('Post not found for id:', req.params.id);
//         return res.status(404).json({ msg: 'Post not found' });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for update:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for delete:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };
// const db = require('../models/db');
// const fs = require('fs');
// const path = require('path');

// exports.getPosts = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id`,
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log('Fetched all posts:', results);
//       res.json(results);
//     }
//   );
// };

// exports.createPost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query(
//     'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
//     [title, content, user_id, image],
//     (err) => {
//       if (err) {
//         console.error('Error creating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ msg: 'Post created' });
//     }
//   );
// };

// exports.getPost = (req, res) => {
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.id = ?`,
//     [req.params.id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (results.length === 0) {
//         console.error('Post not found for id:', req.params.id);
//         return res.status(404).json({ msg: 'Post not found' });
//       }
//       res.json(results[0]);
//     }
//   );
// };

// exports.updatePost = (req, res) => {
//   const { title, content } = req.body;
//   const user_id = req.user.id;
//   const image = req.file ? req.file.filename : null;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for update:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized update attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     const updateQuery = image
//       ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
//       : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
//     const queryParams = image ? [title, content, image, req.params.id] : [title, content, req.params.id];

//     db.query(updateQuery, queryParams, (err) => {
//       if (err) {
//         console.error('Error updating post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage && image) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting old image:', err);
//         });
//       }
//       res.json({ msg: 'Post updated' });
//     });
//   });
// };

// exports.deletePost = (req, res) => {
//   const user_id = req.user.id;

//   db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching post for delete:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     if (results.length === 0) {
//       console.error('Post not found for id:', req.params.id);
//       return res.status(404).json({ msg: 'Post not found' });
//     }
//     if (results[0].user_id !== user_id) {
//       console.error('Unauthorized delete attempt by user:', user_id);
//       return res.status(403).json({ msg: 'Unauthorized' });
//     }

//     const oldImage = results[0].image;
//     db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
//       if (err) {
//         console.error('Error deleting post:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       if (oldImage) {
//         fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
//           if (err) console.error('Error deleting image:', err);
//         });
//       }
//       res.json({ msg: 'Post deleted' });
//     });
//   });
// };

// exports.getComments = (req, res) => {
//   db.query('SELECT * FROM comments WHERE post_id = ?', [req.params.id], (err, results) => {
//     if (err) {
//       console.error('Error fetching comments:', err.message);
//       return res.status(500).json({ msg: 'Database error', error: err.message });
//     }
//     res.json(results);
//   });
// };

// exports.createComment = (req, res) => {
//   const { content } = req.body;
//   const post_id = req.params.id;
//   const user_id = req.user.id;
//   db.query(
//     'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
//     [content, post_id, user_id],
//     (err, result) => {
//       if (err) {
//         console.error('Error creating comment:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       res.json({ id: result.insertId, content });
//     }
//   );
// };

// exports.getUserPosts = (req, res) => {
//   const user_id = req.user.id;
//   console.log('Fetching user posts for user_id:', user_id);
//   db.query(
//     `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
//             COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS likes_count,
//             COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
//      FROM posts p
//      JOIN users u ON p.user_id = u.id
//      WHERE p.user_id = ?`,
//     [user_id],
//     (err, results) => {
//       if (err) {
//         console.error('Error fetching user posts:', err.message);
//         return res.status(500).json({ msg: 'Database error', error: err.message });
//       }
//       console.log(`Fetched posts for user ${user_id}:`, results);
//       res.json(results);
//     }
//   );
// };
const db = require('../models/db');
const fs = require('fs');
const path = require('path');

exports.getPosts = (req, res) => {
  // Get user_id from token if available (optional auth)
  const token = req.header('Authorization')?.replace('Bearer ', '');
  let user_id = null;
  
  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      user_id = decoded.id;
    } catch (err) {
      // Invalid token, continue without user_id
    }
  }
  
  // If user is logged in, include their upvote status
  const upvoteCheck = user_id 
    ? `, COALESCE((SELECT COUNT(*) FROM likes l2 WHERE l2.post_id = p.id AND l2.user_id = ?), 0) AS user_upvoted`
    : ', 0 AS user_upvoted';
  
  const query = `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id
     ORDER BY p.id DESC`;
  
  const params = user_id ? [user_id] : [];
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error fetching posts:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }
    res.json(results);
  });
};

exports.createPost = (req, res) => {
  const { title, content } = req.body;
  const user_id = req.user.id;
  const image = req.file ? req.file.filename : null;

  // Input validation
  if (!title || !title.trim()) {
    return res.status(400).json({ msg: 'Title is required' });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Content is required' });
  }

  db.query(
    'INSERT INTO posts (title, content, user_id, image) VALUES (?, ?, ?, ?)',
    [title.trim(), content.trim(), user_id, image],
    (err) => {
      if (err) {
        console.error('Error creating post:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }
      res.json({ msg: 'Post created' });
    }
  );
};

exports.getPost = (req, res) => {
  const post_id = req.params.id;
  
  // Get user_id from token if available (optional auth)
  const token = req.header('Authorization')?.replace('Bearer ', '');
  let user_id = null;
  
  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      user_id = decoded.id;
    } catch (err) {
      // Invalid token, continue without user_id
    }
  }
  
  // If user is logged in, include their upvote status
  const upvoteCheck = user_id 
    ? `, COALESCE((SELECT COUNT(*) FROM likes l2 WHERE l2.post_id = p.id AND l2.user_id = ?), 0) AS user_upvoted`
    : ', 0 AS user_upvoted';
  
  const query = `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id
     WHERE p.id = ?`;
  
  const params = user_id ? [user_id, post_id] : [post_id];
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error fetching post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }
    if (results.length === 0) {
      console.error('Post not found for id:', post_id);
      return res.status(404).json({ msg: 'Post not found' });
    }
    res.json(results[0]);
  });
};

exports.updatePost = (req, res) => {
  const { title, content } = req.body;
  const user_id = req.user.id;
  const image = req.file ? req.file.filename : null;

  // Input validation
  if (!title || !title.trim()) {
    return res.status(400).json({ msg: 'Title is required' });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Content is required' });
  }

  db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      console.error('Error fetching post for update:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }
    if (results.length === 0) {
      console.error('Post not found for id:', req.params.id);
      return res.status(404).json({ msg: 'Post not found' });
    }
    if (results[0].user_id !== user_id) {
      console.error('Unauthorized update attempt by user:', user_id);
      return res.status(403).json({ msg: 'Unauthorized' });
    }

    const oldImage = results[0].image;
    const updateQuery = image
      ? 'UPDATE posts SET title = ?, content = ?, image = ? WHERE id = ?'
      : 'UPDATE posts SET title = ?, content = ? WHERE id = ?';
    const queryParams = image ? [title.trim(), content.trim(), image, req.params.id] : [title.trim(), content.trim(), req.params.id];

    db.query(updateQuery, queryParams, (err) => {
      if (err) {
        console.error('Error updating post:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }
      if (oldImage && image) {
        const oldImagePath = path.join(__dirname, '../Uploads', oldImage);
        fs.unlink(oldImagePath, (err) => {
          if (err && err.code !== 'ENOENT') {
            console.error('Error deleting old image:', err);
          }
        });
      }
      res.json({ msg: 'Post updated' });
    });
  });
};

exports.deletePost = (req, res) => {
  const user_id = req.user.id;

  db.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id], (err, results) => {
    if (err) {
      console.error('Error fetching post for delete:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }
    if (results.length === 0) {
      console.error('Post not found for id:', req.params.id);
      return res.status(404).json({ msg: 'Post not found' });
    }
    if (results[0].user_id !== user_id) {
      console.error('Unauthorized delete attempt by user:', user_id);
      return res.status(403).json({ msg: 'Unauthorized' });
    }

    const oldImage = results[0].image;
    db.query('DELETE FROM posts WHERE id = ?', [req.params.id], (err) => {
      if (err) {
        console.error('Error deleting post:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }
      if (oldImage) {
        fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
          if (err) console.error('Error deleting image:', err);
        });
      }
      res.json({ msg: 'Post deleted' });
    });
  });
};

exports.getComments = (req, res) => {
  db.query(
    `SELECT c.id, c.content, c.post_id, c.user_id, u.username 
     FROM comments c 
     JOIN users u ON c.user_id = u.id 
     WHERE c.post_id = ? 
     ORDER BY c.id DESC`,
    [req.params.id],
    (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }
      res.json(results);
    }
  );
};

exports.createComment = (req, res) => {
  const { content } = req.body;
  const post_id = req.params.id;
  const user_id = req.user.id;

  // Input validation
  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Comment content is required' });
  }

  // Verify post exists
  db.query('SELECT id FROM posts WHERE id = ?', [post_id], (err, postResults) => {
    if (err) {
      console.error('Error checking post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }

    if (postResults.length === 0) {
      return res.status(404).json({ msg: 'Post not found' });
    }

    db.query(
      'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
      [content.trim(), post_id, user_id],
      (err, result) => {
        if (err) {
          console.error('Error creating comment:', err.message);
          return res.status(500).json({ msg: 'Database error', error: err.message });
        }

        // Fetch the created comment with username
        db.query(
          `SELECT c.id, c.content, c.post_id, c.user_id, u.username 
           FROM comments c 
           JOIN users u ON c.user_id = u.id 
           WHERE c.id = ?`,
          [result.insertId],
          (err, commentResults) => {
            if (err) {
              console.error('Error fetching created comment:', err.message);
              return res.json({ id: result.insertId, content: content.trim(), username: req.user.username });
            }
            res.json(commentResults[0]);
          }
        );
      }
    );
  });
};

exports.getUserPosts = (req, res) => {
  const user_id = req.user.id;
  db.query(
    `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
     FROM posts p
     JOIN users u ON p.user_id = u.id
     WHERE p.user_id = ?
     ORDER BY p.id DESC`,
    [user_id],
    (err, results) => {
      if (err) {
        console.error('Error fetching user posts:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }
      res.json(results);
    }
  );
};

exports.upvotePost = (req, res) => {
  const user_id = req.user.id;
  const post_id = req.params.id;

  // Check if post exists and get post author
  db.query('SELECT id, user_id FROM posts WHERE id = ?', [post_id], (err, results) => {
    if (err) {
      console.error('Error checking post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }

    if (results.length === 0) {
      return res.status(404).json({ msg: 'Post not found' });
    }

    const post = results[0];

    // Prevent users from upvoting their own posts
    if (post.user_id === user_id) {
      return res.status(403).json({ msg: 'You cannot upvote your own post' });
    }

    // Check if user already upvoted
    db.query('SELECT id FROM likes WHERE post_id = ? AND user_id = ?', [post_id, user_id], (err, likeResults) => {
      if (err) {
        console.error('Error checking upvote:', err.message);
        return res.status(500).json({ msg: 'Database error', error: err.message });
      }

      if (likeResults.length > 0) {
        // User already upvoted, remove upvote (allow toggle)
        db.query('DELETE FROM likes WHERE post_id = ? AND user_id = ?', [post_id, user_id], (err) => {
          if (err) {
            console.error('Error removing upvote:', err.message);
            return res.status(500).json({ msg: 'Database error', error: err.message });
          }
          res.json({ msg: 'Upvote removed', upvoted: false });
        });
      } else {
        // Add upvote (one per person - enforced by unique constraint)
        db.query('INSERT INTO likes (post_id, user_id) VALUES (?, ?)', [post_id, user_id], (err) => {
          if (err) {
            // Check if it's a duplicate key error (shouldn't happen but handle gracefully)
            if (err.code === 'ER_DUP_ENTRY') {
              return res.status(400).json({ msg: 'You have already upvoted this post' });
            }
            console.error('Error adding upvote:', err.message);
            return res.status(500).json({ msg: 'Database error', error: err.message });
          }
          res.json({ msg: 'Post upvoted', upvoted: true });
        });
      }
    });
  });
};

exports.getLeaderboard = (req, res) => {
  // Get user_id from token if available (optional auth)
  const token = req.header('Authorization')?.replace('Bearer ', '');
  let user_id = null;
  
  if (token) {
    try {
      const jwt = require('jsonwebtoken');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      user_id = decoded.id;
    } catch (err) {
      // Invalid token, continue without user_id
    }
  }
  
  // If user is logged in, include their upvote status
  const upvoteCheck = user_id 
    ? `, COALESCE((SELECT COUNT(*) FROM likes l2 WHERE l2.post_id = p.id AND l2.user_id = ?), 0) AS user_upvoted`
    : ', 0 AS user_upvoted';
  
  const query = `SELECT p.id, p.title, p.content, p.user_id, p.image, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count,
            p.created_at
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id
     ORDER BY upvotes_count DESC, p.created_at DESC
     LIMIT 50`;
  
  const params = user_id ? [user_id] : [];
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error fetching leaderboard:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    }
    res.json(results);
  });
};