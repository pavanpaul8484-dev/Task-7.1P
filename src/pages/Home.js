import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="card">
      <h2>Welcome{user ? `, ${user.firstName}` : ''}!</h2>
      <p>This is the home page — visible only after login.</p>
      {user && <div className="user-info"><strong>Name:</strong> {user.firstName} {user.lastName}<br/><strong>Email:</strong> {user.email}</div>}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
