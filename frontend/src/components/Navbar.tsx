import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, PlusSquare, BookOpen } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '1rem 0',
      marginBottom: '2rem'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--primary)'
        }}>
          <BookOpen />
          <span>VibeBlog</span>
        </Link>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: 500 }}>Feed</Link>
          {user ? (
            <>
              <Link to="/create" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'var(--primary)',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius)',
                fontWeight: 600,
                color: 'white'
              }}>
                <PlusSquare size={18} />
                Create Post
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>{user.username}</span>
                <button onClick={handleLogout} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--error)'
                }}>
                  <LogOut size={18} />
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius)',
              fontWeight: 600
            }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
