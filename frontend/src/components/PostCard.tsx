import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, Heart, Clock, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

interface PostCardProps {
  post: {
    _id: string;
    title: string;
    content: string;
    imageUrl?: string;
    author: { _id: string; username: string };
    createdAt: string;
    comments_count?: number;
    commentsCount?: number;
    likes?: string[];
    likesCount?: number;
  };
  onDelete?: (id: string) => void;
  onLike?: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete, onLike }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAuthor = user && user.id === post.author._id;
  const isLiked = user && post.likes?.includes(user.id);

  const formattedDate = new Date(post.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDelete) {
      onDelete(post._id);
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onLike) {
      onLike(post._id);
    }
  };

  const handleCommentClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/post/${post._id}#comments`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="glass"
      style={{
        borderRadius: 'var(--radius)',
        padding: '1.5rem',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        cursor: 'pointer',
        position: 'relative'
      }}
      onClick={() => navigate(`/post/${post._id}`)}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <Clock size={14} />
          <span>{formattedDate}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>@{post.author.username}</span>
          {isAuthor && (
            <button 
              onClick={handleDelete}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--error)',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s'
              }}
              className="delete-btn"
              title="Delete Post"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {post.imageUrl && (
        <div style={{
          width: '100%',
          height: '200px',
          borderRadius: 'calc(var(--radius) - 4px)',
          overflow: 'hidden',
          background: 'var(--surface)'
        }}>
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>
      )}

      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3, marginBottom: '0.5rem' }}>
          {post.title}
        </h2>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '0.95rem',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flexGrow: 1
        }}>
          {post.content}
        </p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '1rem',
        borderTop: '1px solid var(--border)',
        marginTop: 'auto'
      }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={handleCommentClick}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.4rem', 
              color: 'var(--text-muted)', 
              fontSize: '0.9rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <MessageSquare size={16} />
            <span>{post.commentsCount || post.comments_count || 0}</span>
          </button>
          <button 
            onClick={handleLike}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.4rem', 
              color: isLiked ? 'var(--error)' : 'var(--text-muted)', 
              fontSize: '0.9rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <Heart size={16} fill={isLiked ? 'var(--error)' : 'none'} />
            <span>{post.likesCount || post.likes?.length || 0}</span>
          </button>
        </div>
        <Link to={`/post/${post._id}`} style={{
          fontSize: '0.9rem',
          fontWeight: 600,
          color: 'var(--primary)'
        }}>
          Read More →
        </Link>
      </div>
    </motion.div>
  );
};

export default PostCard;
