import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      // Get bookmarks from localStorage
      const savedBookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
      setBookmarks(savedBookmarks);

      if (savedBookmarks.length === 0) {
        setLoading(false);
        return;
      }

      // Fetch post details for all bookmarked posts
      const postIds = savedBookmarks.map(b => b.id);
      const postPromises = postIds.map(id =>
        api.get(`/posts/${id}`).catch(() => null)
      );

      const postResults = await Promise.all(postPromises);
      const validPosts = postResults
        .filter(result => result && result.data)
        .map(result => result.data);

      setPosts(validPosts);
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = (postId) => {
    const updatedBookmarks = bookmarks.filter(b => b.id !== postId);
    localStorage.setItem('bookmarks', JSON.stringify(updatedBookmarks));
    setBookmarks(updatedBookmarks);
    setPosts(posts.filter(p => p.id !== postId));
  };

  const clearAllBookmarks = () => {
    if (window.confirm('Are you sure you want to clear all bookmarks?')) {
      localStorage.setItem('bookmarks', JSON.stringify([]));
      setBookmarks([]);
      setPosts([]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center text-gray-600">Loading bookmarks...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <svg
                className="w-8 h-8 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              <h1 className="text-3xl font-bold text-gray-800">My Bookmarks</h1>
            </div>
            {bookmarks.length > 0 && (
              <button
                onClick={clearAllBookmarks}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                aria-label="Clear all bookmarks"
              >
                Clear All
              </button>
            )}
          </div>
          <p className="text-gray-600">
            {bookmarks.length === 0
              ? 'You haven\'t bookmarked any posts yet.'
              : `You have ${bookmarks.length} bookmarked ${bookmarks.length === 1 ? 'post' : 'posts'}.`}
          </p>
        </div>

        {bookmarks.length === 0 ? (
          <div className="bg-white shadow-md rounded-lg p-12 text-center">
            <svg
              className="w-24 h-24 text-gray-300 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              No Bookmarks Yet
            </h2>
            <p className="text-gray-500 mb-6">
              Start bookmarking posts you want to read later!
            </p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Browse Posts
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div
                key={post.id}
                className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <Link
                    to={`/posts/${post.id}`}
                    className="text-xl font-semibold text-blue-600 hover:underline flex-1"
                  >
                    {post.title}
                  </Link>
                  <button
                    onClick={() => removeBookmark(post.id)}
                    className="ml-2 p-2 text-yellow-600 hover:bg-yellow-50 rounded-full transition focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    aria-label="Remove bookmark"
                    title="Remove bookmark"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                    </svg>
                  </button>
                </div>

                {post.category && (
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold mb-2">
                    {post.category}
                  </span>
                )}

                {post.image && (
                  <img
                    src={`http://localhost:5001/uploads/${post.image}`}
                    alt={post.title}
                    className="mt-2 w-full h-48 object-cover rounded-md"
                    loading="lazy"
                    crossOrigin="anonymous"
                  />
                )}

                <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>

                <div className="mt-4 flex items-center justify-between">
                  <Link
                    to={`/posts/${post.id}`}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    Read more →
                  </Link>
                  <span className="text-gray-500 text-sm">
                    {(() => {
                      if (!post.created_at) {
                        return 'Date unavailable';
                      }
                      try {
                        const date = new Date(post.created_at);
                        if (isNaN(date.getTime())) {
                          return 'Date unavailable';
                        }
                        return date.toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        });
                      } catch (e) {
                        return 'Date unavailable';
                      }
                    })()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks;

