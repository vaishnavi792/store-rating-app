import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    alert('Logged out');
    navigate('/login');
  };

  return (
    <nav style={{ padding: '10px', background: '#222', color: '#fff' }}>
      <h3 style={{ display: 'inline', marginRight: '20px' }}>🛍 Store Rating App</h3>
      <Link to="/dashboard" style={{ color: 'white', marginRight: 10 }}>Dashboard</Link>
      <Link to="/login" style={{ color: 'white', marginRight: 10 }}>Login</Link>
      <Link to="/register" style={{ color: 'white', marginRight: 10 }}>Register</Link>
      <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>
    </nav>
  );
};

export default Navbar;

