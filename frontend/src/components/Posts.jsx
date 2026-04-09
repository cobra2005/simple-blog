import React from 'react';
import { Outlet } from 'react-router-dom';

function Posts() {
  return (
    <div className="view-container">
      <h2>Blog</h2>
      <Outlet />
    </div>
  );
}

export default Posts;
