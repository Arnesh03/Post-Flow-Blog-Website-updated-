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

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      setLoading(true);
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

  if (loading) {
    return <p className="text-center text-gray-600">Loading...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Welcome, {user.username}</h1>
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
                <Link to={`/posts/${post.id}`} className="text-xl font-semibold text-blue-600 hover:underline">
                  {post.title}
                </Link>
                <p className="text-gray-500 text-sm mt-1">By {post.username}</p>
                {post.image && (
                  <img
                    src={`http://localhost:5001/uploads/${post.image}`}
                    alt={post.title}
                    className="mt-2 w-full h-48 object-cover rounded-md"
                  />
                )}
                <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
                <div className="mt-4">
                  <p className="text-gray-700">Comments: {post.comments_count || 0}</p>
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