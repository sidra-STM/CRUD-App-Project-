import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: '', content: '' });

  // Fetch all posts on component mount
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/posts');
      setPosts(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await api.delete(`/posts/${id}`);
        setPosts(posts.filter(post => post.id !== id));
        alert('Post deleted successfully');
      } catch (err) {
        console.error('Error deleting post:', err);
        setError('Failed to delete post');
      }
    }
  };

  const handleEditClick = (post) => {
    setEditingId(post.id);
    setEditData({ title: post.title, content: post.content });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveEdit = async (id) => {
    if (!editData.title.trim() || !editData.content.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const response = await api.put(`/posts/${id}`, editData);
      setPosts(posts.map(post => post.id === id ? response.data.post : post));
      setEditingId(null);
      setError(null);
      alert('Post updated successfully');
    } catch (err) {
      console.error('Error updating post:', err);
      setError('Failed to update post');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData({ title: '', content: '' });
  };

  if (loading) {
    return (
      <div className="app">
        <div style={{ textAlign: 'center', padding: '40px' }}>Loading posts...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="app">
        <header>
          <h1>Post Management System</h1>
          <p>Create, update, and manage posts</p>
          <Link to="/create-new-post"><button className="btn-primary">+ Create Post</button></Link>
        </header>

        {error && <div style={{ color: 'red', padding: '10px', marginBottom: '20px', backgroundColor: '#ffe0e0', borderRadius: '4px' }}>{error}</div>}

        <section className="table-section">
          <h2>All Posts ({posts.length})</h2>

          {loading ? (
            <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>Loading posts...</p>
          ) : posts.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#999', padding: '20px' }}>No posts yet. <Link to="/create-new-post">Create your first post!</Link></p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Content</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    {editingId === post.id ? (
                      <>
                        <td>{post.id}</td>
                        <td>
                          <input
                            type="text"
                            name="title"
                            value={editData.title}
                            onChange={handleEditChange}
                            style={{ width: '100%' }}
                          />
                        </td>
                        <td>
                          <textarea
                            name="content"
                            value={editData.content}
                            onChange={handleEditChange}
                            rows="3"
                            style={{ width: '100%' }}
                          ></textarea>
                        </td>
                        <td>{post.created_at ? new Date(post.created_at).toLocaleDateString() : 'N/A'}</td>
                        <td>
                          <button 
                            className="btn-save"
                            onClick={() => handleSaveEdit(post.id)}
                            style={{ marginRight: '5px' }}
                          >
                            Save
                          </button>
                          <button 
                            className="btn-cancel"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{post.id}</td>
                        <td>{post.title}</td>
                        <td>{post.content.substring(0, 50)}...</td>
                        <td>{post.created_at ? new Date(post.created_at).toLocaleDateString() : 'N/A'}</td>
                        <td>
                          <button 
                            className="btn-edit"
                            onClick={() => handleEditClick(post)}
                            style={{ marginRight: '5px' }}
                          >
                            Edit
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => handleDeletePost(post.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}