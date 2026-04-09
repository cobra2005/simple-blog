import React from 'react';
import { Navigate } from 'react-router-dom';

function Stats({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="view-container">
      <h2>Stats View</h2>
      <p>This is a protected page showing blog statistics.</p>
      <ul>
        <li>Total Posts: 2</li>
        <li>Active Readers: 150</li>
        <li>Popularity: High</li>
      </ul>
    </div>
  );
}

export default Stats;
