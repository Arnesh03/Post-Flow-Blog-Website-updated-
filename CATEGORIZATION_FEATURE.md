# Content Categorization Feature

## Overview
The blog website now supports content categorization, allowing users to organize posts by categories and filter posts based on categories.

## Database Changes

### Migration Required
Run the SQL migration script to add the category column to the posts table:

```bash
mysql -u root -p blog_db < backend/migrations/add_category_to_posts.sql
```

Or manually run:
```sql
USE blog_db;
ALTER TABLE posts ADD COLUMN category VARCHAR(50) DEFAULT 'General' AFTER content;
CREATE INDEX idx_category ON posts(category);
UPDATE posts SET category = 'General' WHERE category IS NULL;
```

## Features Added

### 1. Category Selection
- Users can select a category when creating a new post
- Default category is "General" if none is selected
- Categories are dynamically loaded from existing posts

### 2. Category Display
- Category badges are displayed on:
  - Home page (post cards)
  - Post detail page (next to title)
  - Profile page (user's posts)
  - Leaderboard page (top posts)

### 3. Category Filtering
- Home page includes a category filter dropdown
- Users can filter posts by category or view all posts
- Filter updates the post list in real-time

### 4. Category Management
- Categories are automatically created when posts are created with new category names
- All available categories are fetched from the database
- Categories are displayed in alphabetical order

## API Endpoints

### New Endpoint
- `GET /api/posts/categories` - Returns all available categories

### Updated Endpoints
- `GET /api/posts?category=<category_name>` - Filter posts by category
- `POST /api/posts` - Now accepts `category` field in request body
- `PUT /api/posts/:id` - Now accepts `category` field in request body

## Frontend Components Updated

1. **CreatePost.js** - Added category dropdown selector
2. **PostDetail.js** - Added category display and edit capability
3. **Home.js** - Added category filter and category badges
4. **Profile.js** - Added category badges to user posts
5. **Leaderboard.js** - Added category badges to top posts

## Usage

### Creating a Post with Category
1. Navigate to "Create Post"
2. Fill in title and content
3. Select a category from the dropdown (or type a new one)
4. Optionally upload an image
5. Submit the post

### Filtering Posts by Category
1. On the Home page, use the "Filter by:" dropdown
2. Select a category to view only posts in that category
3. Select "All" to view all posts

### Editing Post Category
1. Navigate to a post you created
2. Click "Edit"
3. Change the category in the dropdown
4. Save changes

## Default Categories
The system starts with these default categories:
- General
- Technology
- Lifestyle
- Travel
- Food
- Sports
- Entertainment
- Education

New categories are automatically added when users create posts with new category names.

## Technical Details

### Backend
- Category field added to posts table with VARCHAR(50)
- Index created on category column for faster filtering
- All post queries now include category field
- Category filtering implemented in `getPosts` controller

### Frontend
- Category state management in React components
- Dynamic category fetching from API
- Category badges styled with Tailwind CSS
- Filter dropdown with real-time updates

## Future Enhancements
Potential improvements:
- Category management page (admin)
- Category icons/colors
- Multiple categories per post
- Category statistics/analytics
- Category-based recommendations

