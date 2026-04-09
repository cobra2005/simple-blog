import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [creds, setCreds] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    // For demonstration purposes only.
    if (creds.username === 'admin' && creds.password === '123') {
      onLogin && onLogin({ username: creds.username });
      navigate('/stats');
    } else {
      alert('Invalid credentials! Use admin / 123');
    }
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={creds.username}
            onChange={(e) => setCreds({ ...creds, username: e.target.value })}
            placeholder="admin"
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={creds.password}
            onChange={(e) => setCreds({ ...creds, password: e.target.value })}
            placeholder="123"
          />
        </div>
        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
}

export default Login;
