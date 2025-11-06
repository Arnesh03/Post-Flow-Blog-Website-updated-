# Post Flow

Post Flow is a full-stack blog platform built with Node.js, Express, MySQL, and React. It allows users to register, log in, create/edit/delete posts, add comments, and upload images. The homepage displays all posts under the "Blogs" heading, and authenticated users can view their own posts on their profile page. Features include Tailwind CSS for styling, user authentication with JWT, and a clean, responsive UI.

## Features
- User registration and login with JWT authentication.
- Create, edit, and delete posts (author-only).
- Add comments to posts.
- Upload images with posts (JPEG/PNG, max 5MB).
- Display posts with author usernames, comments count, and text truncation (`line-clamp-3`).
- Profile page showing user-specific posts.
- Responsive design with Tailwind CSS.
- Navbar with "Post Flow" branding and user-specific links.

## Prerequisites
- **Node.js**: v20.19.5 or higher
- **npm**: v10.8.2 or higher
- **MySQL**: 8.0 or higher
- **Windows 10** (or compatible OS)
- **Git** (optional, for cloning the repository)
- **Browser**: Chrome, Firefox, or any modern browser

## Project Structure
```
Post-Flow/
├── backend/                    # Node.js/Express backend
│   ├── controllers/            # Request handlers
│   ├── middleware/             # Authentication middleware
│   ├── models/                 # Database connection
│   ├── routes/                 # API routes
│   ├── Uploads/                # Image storage
│   ├── .env                    # Environment variables
│   └── server.js               # Main server file
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/         # Reusable components (e.g., Navbar.js)
│   │   ├── pages/              # Page components (e.g., Home.js, Profile.js)
│   │   ├── context/            # Auth context for user state
│   │   ├── services/           # API service for HTTP requests
│   │   └── index.css           # Tailwind CSS styles
└── README.md                   # This file
```

## Setup Instructions

### 1. Clone the Repository (Optional)
If the project is hosted on a Git repository:
```bash
git clone <repository-url>
cd Post-Flow
```
If already downloaded, navigate to:
```powershell
cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow
```

### 2. Set Up MySQL Database
1. **Install MySQL** (if not installed):
   - Download and install MySQL 8.0 from [mysql.com](https://dev.mysql.com/downloads/).
   - Configure a root user and password.
2. **Create Database**:
   - Open PowerShell or MySQL command line:
     ```powershell
     mysql -u root -p
     ```
   - Enter your MySQL root password.
   - Create the database:
     ```sql
     CREATE DATABASE blog_db;
     ```
3. **Set Up Tables**:
   - Run the following SQL to create required tables:
     ```sql
     USE blog_db;
     CREATE TABLE users (
       id INT AUTO_INCREMENT PRIMARY KEY,
       username VARCHAR(255) UNIQUE,
       password VARCHAR(255)
     );
     CREATE TABLE posts (
       id INT AUTO_INCREMENT PRIMARY KEY,
       title VARCHAR(255),
       content TEXT,
       user_id INT,
       image VARCHAR(255) DEFAULT NULL,
       FOREIGN KEY (user_id) REFERENCES users(id)
     );
     CREATE TABLE comments (
       id INT AUTO_INCREMENT PRIMARY KEY,
       content TEXT,
       post_id INT,
       user_id INT,
       FOREIGN KEY (post_id) REFERENCES posts(id),
       FOREIGN KEY (user_id) REFERENCES users(id)
     );
     CREATE TABLE likes (
       id INT AUTO_INCREMENT PRIMARY KEY,
       post_id INT,
       user_id INT,
       FOREIGN KEY (post_id) REFERENCES posts(id),
       FOREIGN KEY (user_id) REFERENCES users(id)
     );
     ```
4. **Add Test User**:
   - Generate a bcrypt password:
     ```powershell
     cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow\backend
     node
     ```
     ```javascript
     const bcrypt = require('bcryptjs');
     bcrypt.hash('password123', 10, (err, hash) => console.log(hash));
     ```
   - Insert user (replace `$2a$10$...` with your hash):
     ```sql
     INSERT INTO users (username, password) VALUES ('SHUBHAM', '$2a$10$your_bcrypt_hash');
     ```

### 3. Configure Environment Variables
- Navigate to `backend/` and create or update the `.env` file:
  ```plaintext
  PORT=5000
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=your_mysql_password
  DB_NAME=blog_db
  JWT_SECRET=your_jwt_secret
  ```
- **Note for Other Users**: If running on your laptop, update `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in the `.env` file to match your MySQL configuration. For example, replace `your_mysql_password` with your MySQL root password or a custom user’s password. Ensure MySQL is running on `localhost` or update `DB_HOST` accordingly. Generate a unique `JWT_SECRET` (e.g., a random string like `mysecretkey123`).

### 4. Install Dependencies
1. **Backend**:
   ```powershell
   cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow\backend
   npm install
   ```
   - Installs `express`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `multer`, etc.
2. **Frontend**:
   ```powershell
   cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow\frontend
   npm install
   ```
   - Installs `react`, `react-router-dom`, `axios`, `tailwindcss`, etc.

### 5. Run the Project
1. **Start MySQL**:
   - Press `Win + R`, type `services.msc`, ensure `MySQL80` is running.
2. **Start Backend**:
   ```powershell
   cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow\backend
   node server.js
   ```
   - Should output: `Server running on port 5000` and `MySQL Connected`.
3. **Start Frontend**:
   ```powershell
   cd C:\Users\lenovo\OneDrive\Desktop\Post-Flow\frontend
   npm start
   ```
   - Opens `http://localhost:3000` in your browser.

### 6. Test the Application
- **Homepage** (`http://localhost:3000`):
  - Displays "Blogs" with all posts, showing titles, "By {username}", images, and comments count.
- **Register/Login**:
  - Go to `/register` or `/login`, create or use the "SHUBHAM" account.
- **Profile**:
  - Click username in navbar, view user-specific posts at `/profile`.
- **Create Post**:
  - Go to `/create-post`, add a post with title, content, and optional image (JPEG/PNG, <5MB).
- **Post Details**:
  - Click a post title, view content, comments, and edit/delete options (for post author).
- **Comments**:
  - Add comments on post detail pages (authenticated users only).

### Troubleshooting
- **MySQL Connection Error**:
  - Verify MySQL is running (`services.msc`).
  - Check `.env` for correct `DB_USER`, `DB_PASSWORD`, `DB_NAME`.
  - Run: `mysql -u root -p` and ensure `blog_db` exists.
- **Image Not Displaying**:
  - Ensure images are in `backend/Uploads/`.
  - Check `http://localhost:5000/uploads/image_name.jpg` in browser.
  - Verify `server.js` has: `app.use('/uploads', express.static(path.join(__dirname, 'Uploads')));`.
- **API Errors**:
  - Open browser console (F12 > Console) or use Postman to test `GET http://localhost:5000/api/posts`.
  - Check backend logs in PowerShell.
- **Styling Issues**:
  - Ensure Tailwind CSS is configured in `frontend/src/index.css` and `tailwind.config.js`.
  - Run `npm install` in `frontend/` to reinstall dependencies.
- **Clear Cache**:
  - Browser: F12 > Application > Clear storage.
  - Re-login after clearing.

### Adding Sample Data
To populate the database with sample posts:
```sql
INSERT INTO posts (title, content, user_id, image) VALUES
('The Future of AI in Everyday Life', 'As AI evolves...', (SELECT id FROM users WHERE username = 'SHUBHAM'), 'ai-future.jpg'),
('10 Healthy Breakfast Recipes for Busy Mornings', 'Mornings are chaotic...', (SELECT id FROM users WHERE username = 'SHUBHAM'), 'breakfast.jpg');
```
- Download images from Unsplash (e.g., https://images.unsplash.com/photo-1512436998370-74d8db50682a for capsule wardrobe) and place in `backend/Uploads/`.
- Add comments:
```sql
INSERT INTO comments (content, post_id, user_id) VALUES
('Really insightful post, SHUBHAM! ...', 1, (SELECT id FROM users WHERE username = 'Priya'));
```

### Notes
- Ensure the `Uploads/` folder exists in `backend/` for image storage.
- Use a unique `JWT_SECRET` in `.env` to secure authentication.
- For production, consider using environment-specific configurations and a secure MySQL user (not root).