import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const AdminDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 1. Check JWT token on page load and fetch posts
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/login");
      return;
    } 

    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/post`);
        setPosts(res.data.posts || []);
      } catch (err) {
        setError("Failed to load posts.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [navigate]);

  // 2. Delete a post using the JWT token in Authorization header
  const handleDelete = async (id) => {
    const token = localStorage.getItem("adminToken");
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/post/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // Remove deleted post from UI immediately
      setPosts(posts.filter((post) => post._id !== id));
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/login");
      } else {
        setError(err.response?.data?.message || "Failed to delete post.");
      }
    }
  };

  // 3. Logout admin
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-[#1e134b] via-[#2a1768] to-[#140c36] text-white">
      {/* Navbar */}
      <nav className="w-full h-16 bg-purple-900/80 backdrop-blur-md border-b border-white/10 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <i className="ri-shield-user-line text-xl text-purple-300"></i>
          <h1 className="text-lg font-semibold tracking-wide">Admin Dashboard</h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg text-sm transition"
        >
          <i className="ri-logout-box-r-line"></i>
          <span>Logout</span>
        </button>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl w-full mx-auto p-6 flex-1">
        {/* Stats Header */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div>
            <p className="text-purple-300 text-sm">Total Submissions</p>
            <h2 className="text-2xl font-bold">{posts.length}</h2>
          </div>
          <i className="ri-database-2-line text-3xl text-purple-400"></i>
        </div>

        {/* Error Alert */}
        {error && (
          <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/30 p-3 rounded-lg mb-4">
            &#9888;&#65039; {error}
          </p>
        )}

        {/* Posts List */}
        {loading ? (
          <p className="text-purple-200 text-center py-10">Loading submissions...</p>
        ) : posts.length === 0 ? (
          <p className="text-purple-300 text-center py-10">No submissions found.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm text-purple-300 font-medium">{post.email}</p>
                  <p className="text-white mt-1">{post.message}</p>
                </div>

                <button
                  onClick={() => handleDelete(post._id)}
                  className="self-start sm:self-center flex items-center gap-1 bg-red-500/20 hover:bg-red-500/40 text-red-300 px-3 py-1.5 rounded-lg text-sm transition shrink-0"
                >
                  <i className="ri-delete-bin-line"></i>
                  <span>Delete</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
