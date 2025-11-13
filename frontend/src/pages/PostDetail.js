// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import api from '../services/api';

// const PostDetail = () => {
//   const { id } = useParams();
//   const [post, setPost] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState('');

//   useEffect(() => {
//     api.get(`/posts/${id}`)
//       .then(response => setPost(response.data))
//       .catch(error => console.error('Error fetching post:', error));

//     api.get(`/posts/${id}/comments`)
//       .then(response => setComments(response.data))
//       .catch(error => console.error('Error fetching comments:', error));
//   }, [id]);

//   const handleCommentSubmit = (e) => {
//     e.preventDefault();
//     api.post(`/posts/${id}/comments`, { content: newComment })
//       .then(response => {
//         setComments([...comments, response.data]);
//         setNewComment('');
//       })
//       .catch(error => console.error('Comment error:', error));
//   };

//   if (!post) return <p>Loading...</p>;

//   return (
//     <div>
//       <h1>{post.title}</h1>
//       <p>{post.content}</p>
//       <h2>Comments</h2>
//       <ul>
//         {comments.map(comment => (
//           <li key={comment.id}>{comment.content}</li>
//         ))}
//       </ul>
//       <form onSubmit={handleCommentSubmit}>
//         <textarea value={newComment} onChange={e => setNewComment(e.target.value)} />
//         <button type="submit">Add Comment</button>
//       </form>
//     </div>
//   );
// };

// export default PostDetail;
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import api from '../services/api';

// const PostDetail = () => {
//   const { id } = useParams();
//   const [post, setPost] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState('');

//   useEffect(() => {
//     api.get(`/posts/${id}`)
//       .then(response => setPost(response.data))
//       .catch(error => console.error('Error fetching post:', error));

//     api.get(`/posts/${id}/comments`)
//       .then(response => setComments(response.data))
//       .catch(error => console.error('Error fetching comments:', error));
//   }, [id]);

//   const handleCommentSubmit = (e) => {
//     e.preventDefault();
//     api.post(`/posts/${id}/comments`, { content: newComment })
//       .then(response => {
//         setComments([...comments, response.data]);
//         setNewComment('');
//       })
//       .catch(error => console.error('Comment error:', error));
//   };

//   if (!post) return <p className="text-center text-gray-600">Loading...</p>;

//   return (
//     <div className="max-w-3xl mx-auto">
//       <div className="bg-white shadow-md rounded-lg p-8 mb-8">
//         <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
//         <p className="text-gray-700">{post.content}</p>
//       </div>
//       <div className="bg-white shadow-md rounded-lg p-8">
//         <h2 className="text-2xl font-bold mb-4">Comments</h2>
//         {comments.length === 0 ? (
//           <p className="text-gray-600">No comments yet.</p>
//         ) : (
//           <ul className="space-y-4">
//             {comments.map(comment => (
//               <li key={comment.id} className="border-b pb-4">
//                 <p className="text-gray-700">{comment.content}</p>
//               </li>
//             ))}
//           </ul>
//         )}
//         <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
//           <div>
//             <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Add Comment</label>
//             <textarea
//               id="comment"
//               value={newComment}
//               onChange={e => setNewComment(e.target.value)}
//               className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
//               placeholder="Your comment"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//           >
//             Add Comment
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default PostDetail;
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import api from '../services/api';

// const PostDetail = () => {
//   const { id } = useParams();
//   const [post, setPost] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState('');

//   useEffect(() => {
//     api.get(`/posts/${id}`)
//       .then(response => setPost(response.data))
//       .catch(error => console.error('Error fetching post:', error));

//     api.get(`/posts/${id}/comments`)
//       .then(response => setComments(response.data))
//       .catch(error => console.error('Error fetching comments:', error));
//   }, [id]);

//   const handleCommentSubmit = (e) => {
//     e.preventDefault();
//     api.post(`/posts/${id}/comments`, { content: newComment })
//       .then(response => {
//         setComments([...comments, response.data]);
//         setNewComment('');
//       })
//       .catch(error => console.error('Comment error:', error));
//   };

//   if (!post) return <p className="text-center text-gray-600">Loading...</p>;

//   return (
//     <div className="max-w-3xl mx-auto">
//       <div className="bg-white shadow-md rounded-lg p-8 mb-8">
//         <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
//         {post.image && (
//           <img
//             src={`http://localhost:5001/uploads/${post.image}`}
//             alt={post.title}
//             className="w-full h-64 object-cover rounded-md mb-4"
//           />
//         )}
//         <p className="text-gray-700 break-words">{post.content}</p>
//       </div>
//       <div className="bg-white shadow-md rounded-lg p-8">
//         <h2 className="text-2xl font-bold mb-4">Comments</h2>
//         {comments.length === 0 ? (
//           <p className="text-gray-600">No comments yet.</p>
//         ) : (
//           <ul className="space-y-4">
//             {comments.map(comment => (
//               <li key={comment.id} className="border-b pb-4">
//                 <p className="text-gray-700">{comment.content}</p>
//               </li>
//             ))}
//           </ul>
//         )}
//         <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
//           <div>
//             <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Add Comment</label>
//             <textarea
//               id="comment"
//               value={newComment}
//               onChange={e => setNewComment(e.target.value)}
//               className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
//               placeholder="Your comment"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//           >
//             Add Comment
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default PostDetail;
// import React, { useState, useEffect, useContext } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const PostDetail = () => {
//   const { id } = useParams();
//   const [post, setPost] = useState(null);
//   const [comments, setComments] = useState([]);
//   const [newComment, setNewComment] = useState('');
//   const [isEditing, setIsEditing] = useState(false);
//   const [editTitle, setEditTitle] = useState('');
//   const [editContent, setEditContent] = useState('');
//   const [editImage, setEditImage] = useState(null);
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   useEffect(() => {
//     api.get(`/posts/${id}`)
//       .then(response => {
//         setPost(response.data);
//         setEditTitle(response.data.title);
//         setEditContent(response.data.content);
//       })
//       .catch(error => console.error('Error fetching post:', error));

//     api.get(`/posts/${id}/comments`)
//       .then(response => setComments(response.data))
//       .catch(error => console.error('Error fetching comments:', error));
//   }, [id]);

//   const handleCommentSubmit = (e) => {
//     e.preventDefault();
//     api.post(`/posts/${id}/comments`, { content: newComment })
//       .then(response => {
//         setComments([...comments, response.data]);
//         setNewComment('');
//       })
//       .catch(error => console.error('Comment error:', error));
//   };

//   const handleEditSubmit = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append('title', editTitle);
//     formData.append('content', editContent);
//     if (editImage) {
//       formData.append('image', editImage);
//     }

//     try {
//       await api.put(`/posts/${id}`, formData, {
//         headers: { 'Content-Type': 'multipart/form-data' },
//       });
//       setPost({ ...post, title: editTitle, content: editContent, image: editImage ? post.image : post.image });
//       setIsEditing(false);
//     } catch (error) {
//       console.error('Edit post error:', error);
//     }
//   };

//   const handleDelete = async () => {
//     if (window.confirm('Are you sure you want to delete this post?')) {
//       try {
//         await api.delete(`/posts/${id}`);
//         navigate('/');
//       } catch (error) {
//         console.error('Delete post error:', error);
//       }
//     }
//   };

//   if (!post) return <p className="text-center text-gray-600">Loading...</p>;

//   const isAuthor = user && post.user_id === user.id;

//   return (
//     <div className="max-w-3xl mx-auto">
//       {isEditing ? (
//         <div className="bg-white shadow-md rounded-lg p-8 mb-8">
//           <h2 className="text-2xl font-bold mb-6 text-center">Edit Post</h2>
//           <form onSubmit={handleEditSubmit} className="space-y-4">
//             <div>
//               <label htmlFor="editTitle" className="block text-sm font-medium text-gray-700">Title</label>
//               <input
//                 id="editTitle"
//                 type="text"
//                 value={editTitle}
//                 onChange={e => setEditTitle(e.target.value)}
//                 className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div>
//               <label htmlFor="editContent" className="block text-sm font-medium text-gray-700">Content</label>
//               <textarea
//                 id="editContent"
//                 value={editContent}
//                 onChange={e => setEditContent(e.target.value)}
//                 className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
//               />
//             </div>
//             <div>
//               <label htmlFor="editImage" className="block text-sm font-medium text-gray-700">Upload New Image</label>
//               <input
//                 id="editImage"
//                 type="file"
//                 accept="image/*"
//                 onChange={e => setEditImage(e.target.files[0])}
//                 className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//             <div className="flex space-x-4">
//               <button
//                 type="submit"
//                 className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//               >
//                 Save
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setIsEditing(false)}
//                 className="w-full bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700 transition"
//               >
//                 Cancel
//               </button>
//             </div>
//           </form>
//         </div>
//       ) : (
//         <div className="bg-white shadow-md rounded-lg p-8 mb-8">
//           <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
//           {post.image && (
//             <img
//               src={`http://localhost:5001/uploads/${post.image}`}
//               alt={post.title}
//               className="w-full h-64 object-cover rounded-md mb-4"
//             />
//           )}
//           <p className="text-gray-700 break-words">{post.content}</p>
//           {isAuthor && (
//             <div className="mt-4 flex space-x-4">
//               <button
//                 onClick={() => setIsEditing(true)}
//                 className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={handleDelete}
//                 className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
//               >
//                 Delete
//               </button>
//             </div>
//           )}
//         </div>
//       )}
//       <div className="bg-white shadow-md rounded-lg p-8">
//         <h2 className="text-2xl font-bold mb-4">Comments</h2>
//         {comments.length === 0 ? (
//           <p className="text-gray-600">No comments yet.</p>
//         ) : (
//           <ul className="space-y-4">
//             {comments.map(comment => (
//               <li key={comment.id} className="border-b pb-4">
//                 <p className="text-gray-700 break-words">{comment.content}</p>
//               </li>
//             ))}
//           </ul>
//         )}
//         {user && (
//           <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
//             <div>
//               <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Add Comment</label>
//               <textarea
//                 id="comment"
//                 value={newComment}
//                 onChange={e => setNewComment(e.target.value)}
//                 className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
//                 placeholder="Your comment"
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//             >
//               Add Comment
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PostDetail;
import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import UpvoteButton from '../components/UpvoteButton';
import BookmarkButton from '../components/BookmarkButton';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState('General');
  const [editImage, setEditImage] = useState(null);
  const [categories, setCategories] = useState(['General', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Sports', 'Entertainment', 'Education']);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch all available categories from backend
    api.get('/posts/categories')
      .then(response => {
        if (response.data && response.data.length > 0) {
          // Sort categories alphabetically
          const sortedCategories = [...response.data].sort();
          setCategories(sortedCategories);
        }
      })
      .catch(error => {
        console.error('Error fetching categories:', error);
      });
  }, []);

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then(response => {
        setPost(response.data);
        setEditTitle(response.data.title);
        setEditContent(response.data.content);
        setEditCategory(response.data.category || 'General');
      })
      .catch(error => console.error('Error fetching post:', error));

    api.get(`/posts/${id}/comments`)
      .then(response => setComments(response.data))
      .catch(error => console.error('Error fetching comments:', error));
  }, [id]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      alert('Please enter a comment');
      return;
    }

    api.post(`/posts/${id}/comments`, { content: newComment })
      .then(response => {
        setComments([...comments, response.data]);
        setNewComment('');
      })
      .catch(error => {
        console.error('Comment error:', error);
        const errorMsg = error.response?.data?.msg || 'Failed to add comment. Please try again.';
        alert(errorMsg);
      });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    
    if (!editTitle.trim() || !editContent.trim()) {
      alert('Title and content are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', editTitle);
    formData.append('content', editContent);
    formData.append('category', editCategory);
    if (editImage) {
      formData.append('image', editImage);
    }

    try {
      await api.put(`/posts/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      // Refresh post data
      const response = await api.get(`/posts/${id}`);
      setPost(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Edit post error:', error);
      const errorMsg = error.response?.data?.msg || 'Failed to update post. Please try again.';
      alert(errorMsg);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${id}`);
        navigate('/');
      } catch (error) {
        console.error('Delete post error:', error);
      }
    }
  };

  if (!post) return <p className="text-center text-gray-600">Loading...</p>;

  const isAuthor = user && post.user_id === user.id;

  return (
    <div className="max-w-3xl mx-auto">
      {isEditing ? (
        <div className="bg-white shadow-md rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Edit Post</h2>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div>
              <label htmlFor="editTitle" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                id="editTitle"
                type="text"
                value={editTitle}
                onChange={e => setEditTitle(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="editContent" className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                id="editContent"
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
              />
            </div>
            <div>
              <label htmlFor="editCategory" className="block text-sm font-medium text-gray-700">
                Category <span className="text-gray-500 text-xs">({categories.length} available)</span>
              </label>
              <select
                id="editCategory"
                value={editCategory}
                onChange={e => setEditCategory(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="editImage" className="block text-sm font-medium text-gray-700">Upload New Image</label>
              <input
                id="editImage"
                type="file"
                accept="image/*"
                onChange={e => setEditImage(e.target.files[0])}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex space-x-4">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="w-full bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-lg p-8 mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold">{post.title}</h1>
            {post.category && (
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            )}
          </div>
          <p className="text-gray-500 text-sm mb-4">By {post.username}</p>
          {post.image && (
            <img
              src={`http://localhost:5001/uploads/${post.image}`}
              alt={post.title}
              className="w-full h-64 object-cover rounded-md mb-4"
              loading="lazy"
              crossOrigin="anonymous"
              onError={(e) => {
                console.error('Image failed to load:', e.target.src);
                console.error('Post image field:', post.image);
                // Don't hide, just log the error
              }}
              onLoad={() => {
                console.log('✅ Image loaded:', post.image);
              }}
            />
          )}
          <p className="text-gray-700 break-words">{post.content}</p>
          <div className="mt-4 flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <UpvoteButton 
                post={post} 
                onUpvoteChange={(updatedPost) => {
                  setPost(updatedPost);
                }} 
              />
              <BookmarkButton 
                postId={post.id} 
                postTitle={post.title}
              />
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span>{post.comments_count || 0} comments</span>
            </div>
          </div>
          {isAuthor && (
            <div className="mt-4 flex space-x-4">
              <button
                onClick={() => setIsEditing(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}
      <div className="bg-white shadow-md rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>
        {comments.length === 0 ? (
          <p className="text-gray-600">No comments yet.</p>
        ) : (
          <ul className="space-y-4">
            {comments.map(comment => (
              <li key={comment.id} className="border-b pb-4">
                <p className="text-gray-500 text-sm font-semibold mb-1">
                  {comment.username || 'Anonymous'}
                </p>
                <p className="text-gray-700 break-words">{comment.content}</p>
              </li>
            ))}
          </ul>
        )}
        {user && (
          <form onSubmit={handleCommentSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700">Add Comment</label>
              <textarea
                id="comment"
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
                placeholder="Your comment"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Add Comment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default PostDetail;