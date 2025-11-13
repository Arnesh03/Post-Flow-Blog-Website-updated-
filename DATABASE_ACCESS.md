# Database Access Guide

## Database Information

- **Database Name**: `blog_db`
- **Database Type**: MySQL
- **Host**: `localhost`
- **Port**: `3306` (default)
- **Username**: `root` (or as configured in `.env`)
- **Password**: (as set in your `.env` file)

## Access Methods

### Method 1: MySQL Command Line (Terminal)

```bash
# Connect to MySQL
mysql -u root -p

# Enter your MySQL password when prompted

# Select the database
USE blog_db;

# View all tables
SHOW TABLES;

# View users
SELECT * FROM users;

# View posts
SELECT * FROM posts;

# View comments
SELECT * FROM comments;

# View upvotes/likes
SELECT * FROM likes;

# Exit MySQL
EXIT;
```

### Method 2: MySQL Workbench (GUI Tool)

1. **Download**: https://dev.mysql.com/downloads/workbench/
2. **Install** MySQL Workbench
3. **Create Connection**:
   - Host: `localhost`
   - Port: `3306`
   - Username: `root`
   - Password: (your MySQL password)
   - Default Schema: `blog_db`
4. **Connect** and browse tables visually

### Method 3: VS Code MySQL Extension

1. Install "MySQL" extension in VS Code
2. Add connection:
   - Host: `localhost`
   - Port: `3306`
   - User: `root`
   - Password: (your MySQL password)
   - Database: `blog_db`

### Method 4: phpMyAdmin (Web Interface)

1. Install XAMPP/MAMP (includes phpMyAdmin)
2. Access: http://localhost/phpMyAdmin
3. Login with MySQL credentials
4. Select `blog_db` database

## Useful SQL Queries

### View All Users
```sql
SELECT id, username, created_at FROM users;
```

### View All Posts with Author
```sql
SELECT p.id, p.title, u.username, p.created_at 
FROM posts p 
JOIN users u ON p.user_id = u.id 
ORDER BY p.created_at DESC;
```

### View Posts with Upvote Counts
```sql
SELECT p.id, p.title, u.username, 
       COUNT(l.id) as upvotes_count
FROM posts p 
JOIN users u ON p.user_id = u.id 
LEFT JOIN likes l ON p.id = l.post_id 
GROUP BY p.id 
ORDER BY upvotes_count DESC;
```

### View Comments with Authors
```sql
SELECT c.id, c.content, u.username, p.title as post_title
FROM comments c
JOIN users u ON c.user_id = u.id
JOIN posts p ON c.post_id = p.id
ORDER BY c.created_at DESC;
```

### View Leaderboard (Top Posts)
```sql
SELECT p.id, p.title, u.username,
       COUNT(l.id) as upvotes_count,
       COUNT(DISTINCT c.id) as comments_count
FROM posts p
JOIN users u ON p.user_id = u.id
LEFT JOIN likes l ON p.id = l.post_id
LEFT JOIN comments c ON p.id = c.post_id
GROUP BY p.id
ORDER BY upvotes_count DESC, p.created_at DESC
LIMIT 10;
```

## Database Structure

### Tables

1. **users**
   - `id` (Primary Key)
   - `username` (Unique)
   - `password` (Hashed)
   - `created_at`

2. **posts**
   - `id` (Primary Key)
   - `title`
   - `content`
   - `user_id` (Foreign Key → users.id)
   - `image` (Filename)
   - `created_at`

3. **comments**
   - `id` (Primary Key)
   - `content`
   - `post_id` (Foreign Key → posts.id)
   - `user_id` (Foreign Key → users.id)
   - `created_at`

4. **likes** (Upvotes)
   - `id` (Primary Key)
   - `post_id` (Foreign Key → posts.id)
   - `user_id` (Foreign Key → users.id)
   - `created_at`
   - Unique constraint on (post_id, user_id)

## Data Location

- **Database Files**: Stored in MySQL data directory (typically `/usr/local/mysql/data/blog_db/` on macOS)
- **Uploaded Images**: `backend/Uploads/` directory
- **Configuration**: `backend/.env` file

## Backup Database

```bash
# Export database
mysqldump -u root -p blog_db > blog_db_backup.sql

# Import database
mysql -u root -p blog_db < blog_db_backup.sql
```



