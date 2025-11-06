# Post Flow Blog Website

A full-stack blog platform built with Node.js, Express, MySQL, and React. Features include user authentication, post creation with images, comments, upvoting system, and a leaderboard ranked by upvotes.

## 🚀 Features

- **User Authentication**: Register and login with JWT tokens
- **Post Management**: Create, edit, and delete posts (author-only)
- **Image Uploads**: Upload images with posts (JPEG/PNG, max 5MB)
- **Comments System**: Add comments to posts
- **Upvote System**: Upvote posts (one per user, cannot upvote own posts)
- **Leaderboard**: View top posts ranked by upvotes
- **User Profiles**: View your own posts
- **Responsive Design**: Modern UI with Tailwind CSS

## 📋 Prerequisites

- **Node.js**: v20.19.5 or higher
- **npm**: v10.8.2 or higher
- **MySQL**: 8.0 or higher
- **Git**: For version control

## 🛠️ Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Post-Flow-Blog-Website--master
```

### 2. Set Up MySQL Database

1. **Start MySQL**:
   ```bash
   # macOS
   brew services start mysql
   # or
   mysql.server start
   ```

2. **Create Database and Tables**:
   ```bash
   mysql -u root -p
   ```
   
   Then run:
   ```sql
   CREATE DATABASE IF NOT EXISTS blog_db;
   USE blog_db;
   
   CREATE TABLE IF NOT EXISTS users (
     id INT AUTO_INCREMENT PRIMARY KEY,
     username VARCHAR(255) UNIQUE NOT NULL,
     password VARCHAR(255) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   
   CREATE TABLE IF NOT EXISTS posts (
     id INT AUTO_INCREMENT PRIMARY KEY,
     title VARCHAR(255) NOT NULL,
     content TEXT NOT NULL,
     user_id INT NOT NULL,
     image VARCHAR(255) DEFAULT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
   );
   
   CREATE TABLE IF NOT EXISTS comments (
     id INT AUTO_INCREMENT PRIMARY KEY,
     content TEXT NOT NULL,
     post_id INT NOT NULL,
     user_id INT NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
   );
   
   CREATE TABLE IF NOT EXISTS likes (
     id INT AUTO_INCREMENT PRIMARY KEY,
     post_id INT NOT NULL,
     user_id INT NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     UNIQUE KEY unique_like (post_id, user_id),
     FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
   );
   ```

### 3. Configure Backend

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

3. **Edit `.env` file** with your MySQL credentials:
   ```env
   PORT=5001
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password_here
   DB_NAME=blog_db
   JWT_SECRET=your_secret_key_change_this_in_production
   ```

4. **Install dependencies**:
   ```bash
   npm install
   ```

### 4. Configure Frontend

1. **Navigate to frontend directory**:
   ```bash
   cd ../frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Update API URL** (if backend port differs):
   - Edit `src/services/api.js`
   - Change `baseURL` if needed (default: `http://localhost:5001/api`)

### 5. Run the Application

1. **Start Backend** (in `backend/` directory):
   ```bash
   node server.js
   ```
   Should output: `Server running on port 5001` and `MySQL Connected`

2. **Start Frontend** (in `frontend/` directory, new terminal):
   ```bash
   npm start
   ```
   Opens `http://localhost:3000` in your browser

## 📝 Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Login at `/login`
3. **Create Post**: Click "Create Post" in navbar
4. **View Posts**: Browse all posts on homepage
5. **Upvote**: Click upvote button on posts (cannot upvote your own)
6. **Leaderboard**: View top posts at `/leaderboard`
7. **Profile**: View your posts at `/profile`

## 🔧 Troubleshooting

- **MySQL Connection Error**: Check `.env` file credentials and ensure MySQL is running
- **Port Already in Use**: Change `PORT` in `.env` (backend) or update frontend API URL
- **Image Upload Issues**: Ensure `backend/Uploads/` directory exists
- **CORS Errors**: Verify backend CORS settings match frontend URL

## 📁 Project Structure

```
Post-Flow-Blog-Website--master/
├── backend/                 # Node.js/Express backend
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Authentication middleware
│   ├── models/              # Database connection
│   ├── routes/              # API routes
│   ├── Uploads/             # Image storage
│   ├── .env                 # Environment variables (not in git)
│   └── server.js            # Main server file
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── context/         # Auth context
│   │   └── services/        # API service
│   └── package.json
└── README.md
```

## 🤝 Contributing

1. Create a new branch for your feature
2. Make your changes
3. Commit with descriptive messages
4. Push to your branch
5. Create a pull request

## 📄 License

This project is open source and available for educational purposes.
