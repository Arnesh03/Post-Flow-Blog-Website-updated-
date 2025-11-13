// import React, { useState, useEffect, useContext } from 'react';
// import { Link } from 'react-router-dom';
// import api from '../services/api';
// import { AuthContext } from '../context/AuthContext';

// const Profile = () => {
//   const { user } = useContext(AuthContext);
//   const [posts, setPosts] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (user) {
//       console.log('Fetching posts for user:', user.id, 'username:', user.username);
//       api.get('/users/me/posts')
//         .then(response => {
//           console.log('API Response for /users/me/posts:', response.data);
//           setPosts(response.data);
//           setError(null);
//         })
//         .catch(error => {
//           const errorMsg = error.response?.data?.msg || error.response?.statusText || 'Failed to load posts. Please try again.';
//           console.error('Error fetching user posts:', {
//             message: errorMsg,
//             status: error.response?.status,
//             data: error.response?.data
//           });
//           setError(`Error: ${errorMsg} (Status: ${error.response?.status || 'unknown'})`);
//         });
//     }
//   }, [user]);

//   if (!user) return <p className="text-center text-gray-600">Please login to view your profile.</p>;

//   return (
//     <div className="max-w-3xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6 text-center">Your Profile, {user.username}</h1>
//       {error && <p className="text-red-600 text-center">{error}</p>}
//       {posts.length === 0 && !error ? (
//         <p className="text-center text-gray-600">
//           You haven't posted anything yet. <Link to="/create-post" className="text-blue-600 hover:underline">Create a post!</Link>
//         </p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {posts.map(post => (
//             <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
//               <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
//                 {post.title}
//               </Link>
//               <p className="text-gray-500 text-sm mt-1">By {post.username}</p>
//               {post.image && (
//                 <img
//                   src={`http://localhost:5000/uploads/${post.image}`}
//                   alt={post.title}
//                   className="mt-2 w-full h-48 object-cover rounded-md"
//                 />
//               )}
//               <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
//               <div className="mt-4 flex space-x-4">
//                 <p className="text-gray-700">Likes: {post.likes_count || 0}</p>
//                 <p className="text-gray-700">Comments: {post.comments_count || 0}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default Profile;
import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import BookmarkButton from '../components/BookmarkButton';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState(null);
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    if (user) {
      setLoading(true);
      
      // Fetch user profile (including profile image)
      api.get('/users/me')
        .then(response => {
          setProfileImage(response.data.profile_image);
          setUserProfile(response.data);
        })
        .catch(error => {
          console.error('Error fetching user profile:', error);
        });

      // Fetch user posts
      api.get('/posts/users/me/posts')
        .then(response => {
          setPosts(response.data);
          setError(null);
        })
        .catch(error => {
          const errorMsg = error.response?.data?.msg || error.response?.statusText || 'Failed to load posts. Please try again.';
          console.error('Error fetching user posts:', error);
          setError(errorMsg);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  if (!user) {
    return <p className="text-center text-gray-600">Please login to view your profile.</p>;
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size must be less than 2MB');
        return;
      }
      
      // Validate file type
      if (!file.type.match('image.*')) {
        alert('Please select an image file');
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async () => {
    if (!imagePreview) {
      alert('Please select an image first');
      return;
    }

    const fileInput = document.getElementById('profileImageInput');
    if (!fileInput || !fileInput.files[0]) {
      alert('Please select an image file');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('profileImage', fileInput.files[0]);

    try {
      const response = await api.put('/users/me/profile-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      setProfileImage(response.data.profile_image);
      setIsEditingImage(false);
      setImagePreview(null);
      alert('Profile image updated successfully!');
    } catch (error) {
      console.error('Error uploading profile image:', error);
      alert(error.response?.data?.msg || 'Failed to upload profile image');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    if (!window.confirm('Are you sure you want to remove your profile image?')) {
      return;
    }

    try {
      await api.delete('/users/me/profile-image');
      setProfileImage(null);
      alert('Profile image removed successfully!');
    } catch (error) {
      console.error('Error removing profile image:', error);
      alert(error.response?.data?.msg || 'Failed to remove profile image');
    }
  };

  if (loading) {
    return <p className="text-center text-gray-600">Loading...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Profile Header with Image */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          {/* Profile Image */}
          <div className="relative">
            {profileImage ? (
              <img
                src={`http://localhost:5001/uploads/${profileImage}`}
                alt={`${user.username}'s profile`}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
                loading="lazy"
                crossOrigin="anonymous"
                onError={(e) => {
                  console.error('Profile image failed to load:', e.target.src);
                }}
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gray-300 flex items-center justify-center border-4 border-blue-500">
                <svg
                  className="w-16 h-16 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            )}
            
            {/* Edit Button Overlay */}
            <button
              onClick={() => setIsEditingImage(!isEditingImage)}
              className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition shadow-lg"
              aria-label="Edit profile image"
              title="Edit profile image"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            </button>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {user.username}</h1>
            <p className="text-gray-600">Member since {userProfile?.created_at ? new Date(userProfile.created_at).toLocaleDateString() : 'recently'}</p>
            <p className="text-gray-500 text-sm mt-2">{posts.length} {posts.length === 1 ? 'post' : 'posts'}</p>
          </div>
        </div>

        {/* Image Upload Form */}
        {isEditingImage && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-lg font-semibold mb-4">Update Profile Image</h3>
            
            {imagePreview && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
                />
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="profileImageInput"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Select Image (Max 2MB, JPEG/PNG/GIF)
                </label>
                <input
                  id="profileImageInput"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/gif"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleImageUpload}
                  disabled={!imagePreview || uploading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {uploading ? 'Uploading...' : 'Upload Image'}
                </button>
                
                {profileImage && (
                  <button
                    onClick={handleRemoveImage}
                    className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    Remove Image
                  </button>
                )}
                
                <button
                  onClick={() => {
                    setIsEditingImage(false);
                    setImagePreview(null);
                  }}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
          {error}
        </div>
      )}
      {posts.length === 0 && !error ? (
        <div className="text-center">
          <p className="text-gray-600 mb-4">
            You haven't posted anything yet.
          </p>
          <Link to="/create-post" className="text-blue-600 hover:underline font-semibold">
            Create a new post!
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold mb-4">Your Posts ({posts.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <div key={post.id} className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-2">
                  <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline flex-1">
                    {post.title}
                  </Link>
                  {post.category && (
                    <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold whitespace-nowrap">
                      {post.category}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-sm mt-1">By {post.username}</p>
                {post.image && (
                  <img
                    src={`http://localhost:5001/uploads/${post.image}`}
                    alt={post.title}
                    className="mt-2 w-full h-48 object-cover rounded-md"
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
                <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-gray-700">Comments: {post.comments_count || 0}</p>
                  <BookmarkButton 
                    postId={post.id} 
                    postTitle={post.title}
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;