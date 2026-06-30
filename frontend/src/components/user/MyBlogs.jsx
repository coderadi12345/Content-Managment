import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const MyBlogs = () => {
  const navigate = useNavigate();
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAllBlogs = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('http://localhost:8000/api/user/getallblogs', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.data.success) {
        setAllBlogs(response.data.data || []);
      } else {
        setError('Failed to load blogs');
      }
    } catch (err) {
      console.error('Error fetching blogs:', err);
      setError(err.response?.data?.message || 'Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllBlogs();
  }, []);

  const deleteBlog = async (blogId) => {
    let assure = window.confirm('Are you sure to delete?');
    if (assure) {
      try {
        const response = await axios.delete(`http://localhost:8000/api/user/deleteblog/${blogId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        if (response.data.success) {
          alert(response.data.message);
          getAllBlogs();
        } else {
          alert(response.data.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-700 p-4 m-4 rounded">
        {error}
        <button className="ml-2 underline" onClick={getAllBlogs}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">My Blog Posts</h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => navigate('/user/post')}
        >
          Create New Post
        </button>
      </div>

      {allBlogs.length === 0 ? (
        <div className="text-center py-10">
          <h4 className="text-lg font-medium mb-2">You haven't posted any blogs yet!</h4>
          <p className="text-gray-500 mb-4">Start sharing your thoughts with the world.</p>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            onClick={() => navigate('/user/post')}
          >
            Create Your First Blog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlogs.map((blog) => (
            <div key={blog._id} className="bg-white rounded shadow-md overflow-hidden flex flex-col">
              {blog.photo?.path && (
                <img
                  src={`http://localhost:8000${blog.photo.path}`}
                  alt={blog.name}
                  className="h-48 w-full object-cover"
                />
              )}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-lg font-semibold mb-2">{blog.name}</h3>
                <p className="flex-grow text-gray-700">
                  {blog.message?.length > 100 ? `${blog.message.substring(0, 100)}...` : blog.message}
                </p>
                <div className="flex justify-between items-center mt-4">
                  <small className="text-gray-500">{new Date(blog.createdAt).toLocaleDateString()}</small>
                  <div className="flex space-x-2">
                    <button
                      className="flex items-center text-blue-600 hover:text-blue-800 transition"
                      onClick={() => navigate('/user/post', { state: { blog } })}
                      title="Edit Blog"
                    >
                      <EditIcon fontSize="small" />
                      <span className="ml-1">Edit</span>
                    </button>
                    <button
                      className="flex items-center text-red-600 hover:text-red-800 transition"
                      onClick={() => deleteBlog(blog._id)}
                      title="Delete Blog"
                    >
                      <DeleteIcon fontSize="small" />
                      <span className="ml-1">Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;
