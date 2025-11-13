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
const pool = require('../models/dbPool'); // Connection pool for scalability
const { invalidateCache } = require('../middleware/cache');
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
  
  // Get category filter from query parameter
  const category = req.query.category;
  
  // If user is logged in, include their upvote status
  const upvoteCheck = user_id 
    ? `, COALESCE((SELECT COUNT(*) FROM likes l2 WHERE l2.post_id = p.id AND l2.user_id = ?), 0) AS user_upvoted`
    : ', 0 AS user_upvoted';
  
  // Build query with optional category filter
  let query = `SELECT p.id, p.title, p.content, p.category, p.user_id, p.image, p.created_at, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id`;
  
  let params = [];
  
  // Add category filter if provided
  if (category && category !== 'All') {
    query += ' WHERE p.category = ?';
    params.push(category);
  }
  
  query += ' ORDER BY p.id DESC';
  
  // Add user_id to params if needed
  if (user_id) {
    params = [user_id, ...params];
  }
  
  // Use connection pool for better scalability
  pool.query(query, params)
    .then(([results]) => {
      res.json(results);
    })
    .catch((err) => {
      console.error('Error fetching posts:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.createPost = (req, res) => {
  const { title, content, category } = req.body;
  const user_id = req.user.id;
  const image = req.file ? req.file.filename : null;

  // Debug logging
  console.log('Create post request received:');
  console.log('Title:', title);
  console.log('Content:', content ? content.substring(0, 50) + '...' : 'empty');
  console.log('Category:', category);
  console.log('User ID:', user_id);
  console.log('Image:', image);

  // Input validation
  if (!title || !title.trim()) {
    return res.status(400).json({ msg: 'Title is required' });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Content is required' });
  }

  // Default category if not provided
  const postCategory = category && category.trim() ? category.trim() : 'General';

  // Use connection pool and invalidate cache after creation
  pool.query(
    'INSERT INTO posts (title, content, category, user_id, image) VALUES (?, ?, ?, ?, ?)',
    [title.trim(), content.trim(), postCategory, user_id, image]
  )
    .then(() => {
      // Invalidate cache for posts list and categories
      invalidateCache('/api/posts');
      invalidateCache('/api/posts/categories');
      console.log('Post created successfully');
      res.json({ msg: 'Post created' });
    })
    .catch((err) => {
      console.error('Error creating post:', err.message);
      console.error('SQL Error Code:', err.code);
      console.error('SQL Error SQL State:', err.sqlState);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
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
  
  const query = `SELECT p.id, p.title, p.content, p.category, p.user_id, p.image, p.created_at, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id
     WHERE p.id = ?`;
  
  const params = user_id ? [user_id, post_id] : [post_id];
  
  pool.query(query, params)
    .then(([results]) => {
      if (results.length === 0) {
        console.error('Post not found for id:', post_id);
        return res.status(404).json({ msg: 'Post not found' });
      }
      res.json(results[0]);
    })
    .catch((err) => {
      console.error('Error fetching post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.updatePost = (req, res) => {
  const { title, content, category } = req.body;
  const user_id = req.user.id;
  const image = req.file ? req.file.filename : null;

  // Input validation
  if (!title || !title.trim()) {
    return res.status(400).json({ msg: 'Title is required' });
  }

  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Content is required' });
  }

  // Default category if not provided
  const postCategory = category && category.trim() ? category.trim() : 'General';

  pool.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id])
    .then(([results]) => {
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
        ? 'UPDATE posts SET title = ?, content = ?, category = ?, image = ? WHERE id = ?'
        : 'UPDATE posts SET title = ?, content = ?, category = ? WHERE id = ?';
      const queryParams = image 
        ? [title.trim(), content.trim(), postCategory, image, req.params.id] 
        : [title.trim(), content.trim(), postCategory, req.params.id];

      return pool.query(updateQuery, queryParams)
        .then(() => {
          // Invalidate cache
          invalidateCache('/api/posts');
          invalidateCache(`/api/posts/${req.params.id}`);
          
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
    })
    .catch((err) => {
      console.error('Error updating post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.deletePost = (req, res) => {
  const user_id = req.user.id;

  pool.query('SELECT user_id, image FROM posts WHERE id = ?', [req.params.id])
    .then(([results]) => {
      if (results.length === 0) {
        console.error('Post not found for id:', req.params.id);
        return res.status(404).json({ msg: 'Post not found' });
      }
      if (results[0].user_id !== user_id) {
        console.error('Unauthorized delete attempt by user:', user_id);
        return res.status(403).json({ msg: 'Unauthorized' });
      }

      const oldImage = results[0].image;
      return pool.query('DELETE FROM posts WHERE id = ?', [req.params.id])
        .then(() => {
          // Invalidate cache
          invalidateCache('/api/posts');
          invalidateCache(`/api/posts/${req.params.id}`);
          
          if (oldImage) {
            fs.unlink(path.join(__dirname, '../Uploads', oldImage), (err) => {
              if (err) console.error('Error deleting image:', err);
            });
          }
          res.json({ msg: 'Post deleted' });
        });
    })
    .catch((err) => {
      console.error('Error deleting post:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.getComments = (req, res) => {
  pool.query(
    `SELECT c.id, c.content, c.post_id, c.user_id, u.username 
     FROM comments c 
     JOIN users u ON c.user_id = u.id 
     WHERE c.post_id = ? 
     ORDER BY c.id DESC`,
    [req.params.id]
  )
    .then(([results]) => {
      res.json(results);
    })
    .catch((err) => {
      console.error('Error fetching comments:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.createComment = (req, res) => {
  const { content } = req.body;
  const post_id = req.params.id;
  const user_id = req.user.id;

  // Input validation
  if (!content || !content.trim()) {
    return res.status(400).json({ msg: 'Comment content is required' });
  }

  // Verify post exists and create comment
  pool.query('SELECT id FROM posts WHERE id = ?', [post_id])
    .then(([postResults]) => {
      if (postResults.length === 0) {
        return res.status(404).json({ msg: 'Post not found' });
      }

      return pool.query(
        'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
        [content.trim(), post_id, user_id]
      );
    })
    .then(([result]) => {
      // Invalidate cache for comments
      invalidateCache(`/api/posts/${post_id}/comments`);
      
      const insertId = result.insertId;
      
      // Fetch the created comment with username
      return pool.query(
        `SELECT c.id, c.content, c.post_id, c.user_id, u.username 
         FROM comments c 
         JOIN users u ON c.user_id = u.id 
         WHERE c.id = ?`,
        [insertId]
      )
        .then(([commentResults]) => {
          if (commentResults.length > 0) {
            res.json(commentResults[0]);
          } else {
            res.json({ id: insertId, content: content.trim(), username: req.user.username });
          }
        });
    })
    .catch((err) => {
      console.error('Error creating comment:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.getUserPosts = (req, res) => {
  const user_id = req.user.id;
  pool.query(
    `SELECT p.id, p.title, p.content, p.category, p.user_id, p.image, p.created_at, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count
     FROM posts p
     JOIN users u ON p.user_id = u.id
     WHERE p.user_id = ?
     ORDER BY p.id DESC`,
    [user_id]
  )
    .then(([results]) => {
      res.json(results);
    })
    .catch((err) => {
      console.error('Error fetching user posts:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

exports.upvotePost = (req, res) => {
  const user_id = req.user.id;
  const post_id = req.params.id;

  // Check if post exists and get post author
  pool.query('SELECT id, user_id FROM posts WHERE id = ?', [post_id])
    .then(([results]) => {
      if (results.length === 0) {
        return res.status(404).json({ msg: 'Post not found' });
      }

      const post = results[0];

      // Prevent users from upvoting their own posts
      if (post.user_id === user_id) {
        return res.status(403).json({ msg: 'You cannot upvote your own post' });
      }

      // Check if user already upvoted
      return pool.query('SELECT id FROM likes WHERE post_id = ? AND user_id = ?', [post_id, user_id]);
    })
    .then(([likeResults]) => {
      if (likeResults.length > 0) {
        // User already upvoted, remove upvote (allow toggle)
        return pool.query('DELETE FROM likes WHERE post_id = ? AND user_id = ?', [post_id, user_id])
          .then(() => {
            // Invalidate cache
            invalidateCache(`/api/posts/${post_id}`);
            invalidateCache('/api/posts/leaderboard');
            res.json({ msg: 'Upvote removed', upvoted: false });
          });
      } else {
        // Add upvote (one per person - enforced by unique constraint)
        return pool.query('INSERT INTO likes (post_id, user_id) VALUES (?, ?)', [post_id, user_id])
          .then(() => {
            // Invalidate cache
            invalidateCache(`/api/posts/${post_id}`);
            invalidateCache('/api/posts/leaderboard');
            res.json({ msg: 'Post upvoted', upvoted: true });
          });
      }
    })
    .catch((err) => {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ msg: 'You have already upvoted this post' });
      }
      console.error('Error processing upvote:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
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
  
  const query = `SELECT p.id, p.title, p.content, p.category, p.user_id, p.image, u.username,
            COALESCE((SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id), 0) AS upvotes_count,
            COALESCE((SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id), 0) AS comments_count,
            p.created_at
            ${upvoteCheck}
     FROM posts p
     JOIN users u ON p.user_id = u.id
     ORDER BY upvotes_count DESC, p.created_at DESC
     LIMIT 50`;
  
  const params = user_id ? [user_id] : [];
  
  pool.query(query, params)
    .then(([results]) => {
      res.json(results);
    })
    .catch((err) => {
      console.error('Error fetching leaderboard:', err.message);
      return res.status(500).json({ msg: 'Database error', error: err.message });
    });
};

// Get all available categories (cached for scalability)
exports.getCategories = (req, res) => {
  // Default/predefined categories
  const defaultCategories = [
    'General',
    'Technology',
    'Lifestyle',
    'Travel',
    'Food',
    'Sports',
    'Entertainment',
    'Education',
    'Health',
    'Business',
    'Science',
    'Art',
    'Music',
    'Photography',
    'Fashion',
    'Gaming',
    'News',
    'Politics',
    'Religion',
    'Philosophy'
  ];

  pool.query('SELECT DISTINCT category FROM posts WHERE category IS NOT NULL ORDER BY category')
    .then(([results]) => {
      // Get categories from database
      const dbCategories = results.map(row => row.category);
      
      // Merge default categories with database categories
      // Use Set to remove duplicates and maintain order
      const allCategories = [...new Set([...defaultCategories, ...dbCategories])];
      
      // Sort alphabetically
      allCategories.sort();
      
      res.json(allCategories);
    })
    .catch((err) => {
      console.error('Error fetching categories:', err.message);
      // Return default categories if database query fails
      return res.json(defaultCategories);
    });
};