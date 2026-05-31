import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { Save, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CreatePost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    imageUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      const fetchPost = async () => {
        try {
          const response = await api.get(`/posts/${id}`);
          setFormData({
            title: response.data.title,
            content: response.data.content,
            imageUrl: response.data.imageUrl || ''
          });
        } catch (err) {
          console.error('Failed to fetch post for editing');
        } finally {
          setFetching(false);
        }
      };
      fetchPost();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/posts/${id}`, formData);
      } else {
        await api.post('/posts', formData);
      }
      navigate('/');
    } catch (err) {
      console.error('Failed to publish post:', err);
      alert('Failed to publish post. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <Loader2 className="animate-spin" size={48} color="var(--primary)" />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ maxWidth: '700px', margin: '0 auto' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>
          {isEdit ? 'Edit Post' : 'Create New Post'}
        </h1>
        <button onClick={() => navigate(-1)} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--text-muted)'
        }}>
          <X size={20} /> Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Title</label>
          <input
            type="text"
            placeholder="Enter a catchy title..."
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            style={{ fontSize: '1.25rem', fontWeight: 600, padding: '1rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Image URL</label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            style={{ padding: '0.75rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexGrow: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-muted)' }}>Content</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="button" style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Markdown Supported</button>
            </div>
          </div>
          <textarea
            placeholder="Share your thoughts with the world..."
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            required
            style={{
              minHeight: '400px',
              fontSize: '1.1rem',
              lineHeight: 1.6,
              resize: 'vertical',
              padding: '1rem'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
          <button
            type="button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.875rem 1.5rem',
              borderRadius: 'var(--radius)',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              fontWeight: 600
            }}
          >
            <ImageIcon size={18} />
            Add Image
          </button>
          
          <button
            type="submit"
            disabled={loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.875rem 2rem',
              borderRadius: 'var(--radius)',
              background: 'var(--primary)',
              color: 'white',
              fontWeight: 700,
              fontSize: '1rem',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Saving...' : 'Publish Post'}
            <Save size={18} />
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreatePost;
