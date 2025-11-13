// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');

// const router = express.Router();

// router.get('/', auth, postController.getPosts);
// router.post('/', auth, postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
// });

// const router = express.Router();

// router.get('/', auth, postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts); // Removed auth middleware
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);
// router.get('/users/me/posts', auth, postController.getUserPosts);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);
// router.get('/users/me/posts', auth, postController.getUserPosts);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'Uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'Uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);

// module.exports = router;
// const express = require('express');
// const postController = require('../controllers/postController');
// const auth = require('../middleware/auth');
// const multer = require('multer');
// const path = require('path');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'Uploads/');
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
//     if (extname && mimetype) {
//       return cb(null, true);
//     }
//     cb(new Error('Only images (jpeg, jpg, png) are allowed'));
//   },
//   limits: { fileSize: 5 * 1024 * 1024 },
// });

// const router = express.Router();

// router.get('/', postController.getPosts);
// router.post('/', auth, upload.single('image'), postController.createPost);
// router.get('/:id', auth, postController.getPost);
// router.put('/:id', auth, upload.single('image'), postController.updatePost);
// router.delete('/:id', auth, postController.deletePost);
// router.get('/:id/comments', auth, postController.getComments);
// router.post('/:id/comments', auth, postController.createComment);
// router.get('/users/me/posts', auth, postController.getUserPosts);

// module.exports = router;
const express = require('express');
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const fs = require('fs');

// Ensure Uploads directory exists
const uploadsDir = path.join(__dirname, '../Uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error('Only images (jpeg, jpg, png) are allowed'));
  },
  limits: { fileSize: 5 * 1024 * 1024 },
});

// Error handling middleware for multer
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ msg: 'File too large. Maximum size is 5MB' });
    }
    return res.status(400).json({ msg: err.message });
  }
  if (err) {
    return res.status(400).json({ msg: err.message });
  }
  next();
};

const { postCreationLimiter, commentLimiter } = require('../middleware/rateLimiter');
const { cacheMiddleware } = require('../middleware/cache');

const router = express.Router();

// Specific routes (must be before /:id route to avoid conflict)
// Add caching to frequently accessed read-only endpoints for scalability
router.get('/leaderboard', cacheMiddleware(300), postController.getLeaderboard); // Cache for 5 minutes
router.get('/categories', cacheMiddleware(600), postController.getCategories); // Cache for 10 minutes
router.get('/users/me/posts', auth, postController.getUserPosts);

// Post routes
router.get('/', cacheMiddleware(60), postController.getPosts); // Cache for 1 minute
router.post('/', auth, postCreationLimiter, upload.single('image'), handleMulterError, postController.createPost);

// Routes with :id parameter (must be last)
router.get('/:id', cacheMiddleware(300), postController.getPost); // Cache for 5 minutes
router.get('/:id/comments', cacheMiddleware(60), postController.getComments); // Cache for 1 minute
router.put('/:id', auth, upload.single('image'), handleMulterError, postController.updatePost);
router.delete('/:id', auth, postController.deletePost);
router.post('/:id/upvote', auth, postController.upvotePost);
router.post('/:id/comments', auth, commentLimiter, postController.createComment);

module.exports = router;