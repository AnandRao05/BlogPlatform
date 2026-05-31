import React, { useState, useEffect } from 'react';
import PostCard from '../components/PostCard';
import api from '../services/api';
import { Search, Loader2 } from 'lucide-react';

const Home: React.FC = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await api.get('/posts');
        setPosts(response.data);
      } catch (err: any) {
        console.error('Failed to fetch posts:', err);
        setError(err.response?.data?.message || 'Failed to connect to the backend server.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePostDelete = async (postId: string) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await api.delete(`/posts/${postId}`);
      setPosts(posts.filter(post => post._id !== postId));
    } catch (err: any) {
      console.error('Failed to delete post:', err);
      alert(err.response?.data?.message || 'Failed to delete post');
    }
  };

  const handlePostLike = async (postId: string) => {
    try {
      const response = await api.put(`/posts/${postId}/like`);
      const { likes, likesCount } = response.data;
      setPosts(posts.map(post => 
        post._id === postId ? { ...post, likes, likesCount } : post
      ));
    } catch (err: any) {
      console.error('Failed to like post:', err);
      // alert(err.response?.data?.message || 'Failed to like post');
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <section style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(90deg, var(--primary), #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Explore the Hive Minds.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Sustainable insights, cutting-edge tech, and vibrant stories from creators around the world.
        </p>

        <div style={{ position: 'relative', maxWidth: '500px', margin: '0 auto' }}>
          <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
          <input
            type="text"
            placeholder="Search for articles, topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', paddingLeft: '3rem', fontSize: '1rem' }}
          />
        </div>
      </section>

      {error && (
        <div style={{
          background: 'hsla(0, 80%, 60%, 0.1)',
          color: 'var(--error)',
          padding: '1rem',
          borderRadius: 'var(--radius)',
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 className="animate-spin" size={48} color="var(--primary)" />
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {filteredPosts.map(post => (
            <PostCard key={post._id} post={post} onDelete={handlePostDelete} onLike={handlePostLike} />
          ))}
          {filteredPosts.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
              No posts found matching your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
