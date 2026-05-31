import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';
import { ChevronLeft, Edit3, Trash2, Heart, Clock, User as UserIcon, Loader2 } from 'lucide-react';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await api.get(`/posts/${id}`);
        setPost(response.data);
      } catch (err: any) {
        console.error('Failed to fetch post:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleAddComment = async (content: string) => {
    try {
      const response = await api.post(`/posts/${id}/comments`, { content });
      setPost({ 
        ...post, 
        comments: [...post.comments, response.data],
        commentsCount: (post.commentsCount || 0) + 1
      });
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      navigate('/');
    } catch (err) {
      console.error('Failed to delete post:', err);
      alert('Failed to delete post');
    }
  };

  const handleLike = async () => {
    try {
      const response = await api.put(`/posts/${id}/like`);
      const { likes, likesCount } = response.data;
      setPost({ ...post, likes, likesCount });
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
      <Loader2 className="animate-spin" size={48} color="var(--primary)" />
    </div>
  );

  if (!post) return <div style={{ textAlign: 'center', padding: '4rem' }}>Post not found.</div>;

  const isAuthor = user && user.id === post.author._id;
  const isLiked = user && post.likes?.includes(user.id);

  return (
    <article style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button onClick={() => navigate(-1)} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        color: 'var(--text-muted)',
        marginBottom: '2rem',
        fontSize: '1rem'
      }}>
        <ChevronLeft size={20} /> Back to Feed
      </button>

      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginBottom: '1.5rem' }}>
          {post.title}
        </h1>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          padding: '1rem 0',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ background: 'var(--surface)', padding: '0.4rem', borderRadius: '50%' }}>
                <UserIcon size={18} color="var(--primary)" />
              </div>
              <span style={{ fontWeight: 600 }}>{post.author.username}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
              <Clock size={16} />
              <span>{new Date(post.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button onClick={handleLike} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: isLiked ? 'var(--error)' : 'var(--text-muted)',
              fontWeight: 600,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}>
              <Heart size={18} fill={isLiked ? 'var(--error)' : 'none'} />
              <span>{post.likesCount || post.likes?.length || 0} Likes</span>
            </button>
            {isAuthor && (
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => navigate(`/edit/${post._id}`)} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0
                }}>
                  <Edit3 size={18} /> Edit
                </button>
                <button onClick={handleDelete} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--error)',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0
                }}>
                  <Trash2 size={18} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {post.imageUrl && (
        <div style={{
          width: '100%',
          height: '400px',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          marginBottom: '2.5rem',
          background: 'var(--surface)'
        }}>
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}

      <div style={{
        fontSize: '1.15rem',
        lineHeight: 1.8,
        color: 'var(--text)',
        whiteSpace: 'pre-wrap',
        marginBottom: '4rem'
      }}>
        {post.content}
      </div>

      <CommentSection comments={post.comments || []} postId={post._id} onAddComment={handleAddComment} />
    </article>
  );
};

export default PostDetail;
