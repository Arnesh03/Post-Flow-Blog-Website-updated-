import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const UpvoteButton = ({ post, onUpvoteChange }) => {
  const { user } = useContext(AuthContext);
  // Handle user_upvoted as number (0 or 1) or boolean
  const initialUpvoted = post.user_upvoted !== undefined ? (post.user_upvoted > 0 || post.user_upvoted === true) : false;
  const [upvoted, setUpvoted] = useState(initialUpvoted);
  const [upvotesCount, setUpvotesCount] = useState(post.upvotes_count || post.likes_count || 0);
  const [loading, setLoading] = useState(false);

  // Check if current user is the post author
  const isPostAuthor = user && post.user_id && post.user_id === user.id;

  const handleUpvote = async () => {
    if (!user) {
      alert('Please login to upvote posts');
      return;
    }

    if (isPostAuthor) {
      alert('You cannot upvote your own post');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post(`/posts/${post.id}/upvote`);
      setUpvoted(response.data.upvoted);
      // Refresh the post to get updated count
      const postResponse = await api.get(`/posts/${post.id}`);
      const updatedCount = postResponse.data.upvotes_count || postResponse.data.likes_count || 0;
      setUpvotesCount(updatedCount);
      
      if (onUpvoteChange) {
        onUpvoteChange(postResponse.data);
      }
    } catch (error) {
      console.error('Error upvoting post:', error);
      console.error('Error details:', error.response?.data);
      const errorMsg = error.response?.data?.msg || error.message || 'Failed to upvote. Please try again.';
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Show upvote count only (no button) if user is not logged in
  if (!user) {
    return (
      <div className="flex items-center space-x-2 text-gray-500">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
        <span>{upvotesCount}</span>
      </div>
    );
  }

  // Show upvote count only (no button) if user is the post author
  if (isPostAuthor) {
    return (
      <div className="flex items-center space-x-2 text-gray-500" title="You cannot upvote your own post">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
        <span className="font-semibold">{upvotesCount}</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleUpvote}
      disabled={loading}
      className={`flex items-center space-x-2 px-3 py-1 rounded-md transition ${
        upvoted
          ? 'bg-blue-600 text-white hover:bg-blue-700'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
      title={upvoted ? 'Remove upvote' : 'Upvote this post'}
    >
      <svg
        className={`w-5 h-5 ${upvoted ? 'fill-current' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
      <span className="font-semibold">{upvotesCount}</span>
    </button>
  );
};

export default UpvoteButton;

