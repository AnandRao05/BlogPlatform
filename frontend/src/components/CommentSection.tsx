import React, { useState } from 'react';
import { Send, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Comment {
  _id: string;
  content: string;
  author: { username: string };
  createdAt: string;
}

interface CommentSectionProps {
  comments: Comment[];
  postId: string;
  onAddComment: (content: string) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments, onAddComment }) => {
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(newComment);
    setNewComment('');
  };

  return (
    <div style={{ marginTop: '3rem' }}>
      <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.5rem' }}>
        Comments ({comments.length})
      </h3>

      {user ? (
        <form onSubmit={handleSubmit} style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            style={{ flexGrow: 1 }}
          />
          <button type="submit" style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '0.75rem 1.5rem',
            borderRadius: 'var(--radius)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 600
          }}>
            <Send size={18} />
            Post
          </button>
        </form>
      ) : (
        <div className="glass" style={{
          padding: '1rem',
          borderRadius: 'var(--radius)',
          textAlign: 'center',
          color: 'var(--text-muted)',
          marginBottom: '2rem'
        }}>
          Please login to leave a comment.
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {comments.map((comment) => (
          <div key={comment._id} className="glass" style={{
            padding: '1rem',
            borderRadius: 'var(--radius)',
            borderLeft: '4px solid var(--primary)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{
                  background: 'var(--surface)',
                  padding: '0.25rem',
                  borderRadius: '50%'
                }}>
                  <UserIcon size={16} color="var(--primary)" />
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{comment.author.username}</span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p style={{ fontSize: '0.95rem' }}>{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
