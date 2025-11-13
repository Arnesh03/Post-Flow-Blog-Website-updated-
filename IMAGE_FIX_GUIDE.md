# Image Display Fix Guide

## Issue
Images are not showing in posts on the frontend.

## Root Cause
The issue is likely related to:
1. Content Security Policy (CSP) blocking images
2. Cross-Origin Resource Policy (CORP) restrictions
3. Browser caching old responses

## Solutions Applied

### 1. Updated Security Headers
- Added explicit image source permissions in CSP
- Set `crossOriginResourcePolicy` to `cross-origin`
- Ensured CORS headers are set for static files

### 2. Reordered Middleware
- Static file serving moved before security middleware
- CORS configured before static files

## Testing

### Check if images are accessible:
```bash
curl -I http://localhost:5001/uploads/1762971293600.jpeg
```

### Check browser console:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for CSP or CORS errors
4. Go to Network tab
5. Check if image requests are being made
6. Check the response status and headers

### Manual Test:
1. Open browser
2. Go to: `http://localhost:5001/uploads/1762971293600.jpeg`
3. Image should display directly

## If Images Still Don't Show

### Step 1: Clear Browser Cache
- **Chrome/Edge**: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
- **Firefox**: Ctrl+Shift+Delete (Windows) or Cmd+Shift+Delete (Mac)
- Select "Cached images and files"
- Clear data

### Step 2: Hard Refresh
- **Chrome/Edge**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- **Firefox**: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)

### Step 3: Check Browser Console
Open DevTools (F12) and check:
- **Console tab**: Look for errors
- **Network tab**: Check if image requests are failing
- **Application tab**: Check if CSP is blocking

### Step 4: Verify Image URLs
Check that the image URL in the browser matches:
```
http://localhost:5001/uploads/[filename]
```

### Step 5: Test Direct Image Access
Try accessing an image directly in browser:
```
http://localhost:5001/uploads/1762971293600.jpeg
```

If this works, the issue is with the frontend rendering.
If this doesn't work, the issue is with the backend serving.

## Current Configuration

### Backend (`server.js`):
- Static files served from `/uploads` route
- CORS enabled for `http://localhost:3000`
- Images accessible at `http://localhost:5001/uploads/[filename]`

### Frontend:
- Images loaded from `http://localhost:5001/uploads/${post.image}`
- Used in: Home.js, PostDetail.js, Profile.js, Leaderboard.js

## Debugging Commands

```bash
# Check if server is running
ps aux | grep "node server.js"

# Check backend logs
tail -f /tmp/backend.log

# Test image access
curl -I http://localhost:5001/uploads/1762971293600.jpeg

# Check API response
curl http://localhost:5001/api/posts | jq '.[0].image'
```

## Expected Behavior

After fixes:
1. Images should load on Home page
2. Images should load on Post Detail page
3. Images should load on Profile page
4. Images should load on Leaderboard page
5. No console errors related to images
6. Network tab shows 200 status for image requests

