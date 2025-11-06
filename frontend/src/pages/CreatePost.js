// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../services/api';

// const CreatePost = () => {
//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     api.post('/posts', { title, content })
//       .then(() => navigate('/'))
//       .catch(error => console.error('Create post error:', error));
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Create Post</h2>
//       <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
//       <textarea placeholder="Content" value={content} onChange={e => setContent(e.target.value)} />
//       <button type="submit">Submit</button>
//     </form>
//   );
// };

// export default CreatePost;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../services/api';

// const CreatePost = () => {
//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     api.post('/posts', { title, content })
//       .then(() => navigate('/'))
//       .catch(error => console.error('Create post error:', error));
//   };

//   return (
//     <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8">
//       <h2 className="text-2xl font-bold mb-6 text-center">Create Post</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
//           <input
//             id="title"
//             type="text"
//             placeholder="Title"
//             value={title}
//             onChange={e => setTitle(e.target.value)}
//             className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//         </div>
//         <div>
//           <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
//           <textarea
//             id="content"
//             placeholder="Content"
//             value={content}
//             onChange={e => setContent(e.target.value)}
//             className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
//           />
//         </div>
//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreatePost;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert('Title and content are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) {
      formData.append('image', image);
    }

    try {
      await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/');
    } catch (error) {
      console.error('Create post error:', error);
      const errorMsg = error.response?.data?.msg || 'Failed to create post. Please try again.';
      alert(errorMsg);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Create Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
          <textarea
            id="content"
            placeholder="Content"
            value={content}
            onChange={e => setContent(e.target.value)}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
          />
        </div>
        <div>
          <label htmlFor="image" className="block text-sm font-medium text-gray-700">Upload Image</label>
          <input
            id="image"
            type="file"
            accept="image/*"
            onChange={e => setImage(e.target.files[0])}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreatePost;