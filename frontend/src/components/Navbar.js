// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav style={{ padding: '10px', background: '#f0f0f0' }}>
//       <Link to="/">Home</Link> | 
//       {user ? (
//         <>
//           <Link to="/create-post">Create Post</Link> | 
//           <button onClick={logout}>Logout</button>
//         </>
//       ) : (
//         <>
//           <Link to="/login">Login</Link> | 
//           <Link to="/register">Register</Link>
//         </>
//       )}
//     </nav>
//   );
// };

// export default Navbar;
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-blue-600 text-white shadow-md">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold">Blog Platform</Link>
//         <div className="space-x-4">
//           <Link to="/" className="hover:text-blue-200">Home</Link>
//           {user ? (
//             <>
//               <Link to="/create-post" className="hover:text-blue-200">Create Post</Link>
//               <button
//                 onClick={logout}
//                 className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-blue-200">Login</Link>
//               <Link to="/register" className="hover:text-blue-200">Register</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-blue-600 text-white shadow-md">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold">Blog Platform</Link>
//         <div className="space-x-4">
//           <Link to="/" className="hover:text-blue-200">Home</Link>
//           {user ? (
//             <>
//               <Link to="/dashboard" className="hover:text-blue-200">{user.username}</Link>
//               <Link to="/create-post" className="hover:text-blue-200">Create Post</Link>
//               <button
//                 onClick={logout}
//                 className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-blue-200">Login</Link>
//               <Link to="/register" className="hover:text-blue-200">Register</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-blue-600 text-white shadow-md">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold">Blog Platform</Link>
//         <div className="space-x-4">
//           <Link to="/" className="hover:text-blue-200">Home</Link>
//           {user ? (
//             <>
//               <Link to="/profile" className="hover:text-blue-200">{user.username}</Link>
//               <Link to="/create-post" className="hover:text-blue-200">Create Post</Link>
//               <button
//                 onClick={logout}
//                 className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-blue-200">Login</Link>
//               <Link to="/register" className="hover:text-blue-200">Register</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';

// const Navbar = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <nav className="bg-blue-600 text-white shadow-md">
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//         <Link to="/" className="text-2xl font-bold">Blog Platform</Link>
//         <div className="space-x-4">
//           <Link to="/" className="hover:text-blue-200">Home</Link>
//           {user ? (
//             <>
//               <Link to="/profile" className="hover:text-blue-200">{user.username}</Link>
//               <Link to="/create-post" className="hover:text-blue-200">Create Post</Link>
//               <button
//                 onClick={logout}
//                 className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-blue-200">Login</Link>
//               <Link to="/register" className="hover:text-blue-200">Register</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">Post Flow</Link>
        <div className="space-x-4 flex items-center">
          <Link to="/" className="hover:text-blue-200">Home</Link>
          <Link to="/leaderboard" className="hover:text-blue-200">🏆 Leaderboard</Link>
          <Link to="/bookmarks" className="hover:text-blue-200 flex items-center space-x-1">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
            <span>Bookmarks</span>
          </Link>
          {user ? (
            <>
              <Link to="/profile" className="hover:text-blue-200">{user.username}</Link>
              <Link to="/create-post" className="hover:text-blue-200">Create Post</Link>
              <button
                onClick={logout}
                className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200">Login</Link>
              <Link to="/register" className="hover:text-blue-200">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
