import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/events">Events</Link></li>
        
        {user ? (
          <>
            <li><Link to="/my-events">My Events</Link></li>
            {(user.role === 'admin' || user.role === 'organizer') && (
              <li><Link to="/create-event">Create Event</Link></li>
            )}
            {user.role === 'admin' && (
              <li><Link to="/dashboard">Dashboard</Link></li>
            )}
            <li style={{ marginLeft: 'auto' }}>
              <span>Welcome, {user.name}</span>
            </li>
            <li>
              <button onClick={handleLogout} className="btn btn-danger">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li style={{ marginLeft: 'auto' }}>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
