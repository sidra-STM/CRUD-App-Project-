import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/api'

export default function CreateNewPage() {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.content.trim()) {
      setError(' Please fill in all fields')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await api.post('/posts', formData)
      console.log('Post created:', response.data)
      
      // Reset form and navigate back to home
      setFormData({ title: '', content: '' })
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'An error occurred while creating the post')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="create-post-page">
      <div className="container">
        <header className="page-header">
          <button 
            className="btn-back"
            onClick={() => navigate('/')}
          >
            ← Back to Home
          </button>
          <h1>Create New Post</h1>
          <p>Fill in the details below to create a new post</p>
        </header>

        <div className="form-container">
          <form onSubmit={handleSubmit}>
            {error && <div className="error-message">{error}</div>}
            
            <div className="form-group">
              <label htmlFor="title">Post Title</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="Enter post title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="content">Post Content</label>
              <textarea
                id="content"
                name="content"
                placeholder="Write your post content here..."
                rows="8"
                value={formData.content}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create Post'}
              </button>
              <button 
                type="reset" 
                className="btn-secondary"
                onClick={() => setFormData({ title: '', content: '' })}
              >
                Clear
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => navigate('/')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
