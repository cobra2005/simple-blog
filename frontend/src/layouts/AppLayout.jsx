import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';

function AppLayout({ user, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    onLogout && onLogout();
    navigate('/');
  }

  return (
    <div className="app-layout">
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/posts" className="nav-link">Posts</Link>
          <Link to="/about" className="nav-link">About</Link>
          <span className="divider">|</span>
          {user && <Link to="/stats" className="nav-link">Stats</Link>}
          {!user && <Link to="/login" className="nav-link">Login</Link>}
          {user && (
            <span onClick={handleLogout} className="nav-link logout-btn">
              Logout ({user.username})
            </span>
          )}
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}


export default AppLayout;
