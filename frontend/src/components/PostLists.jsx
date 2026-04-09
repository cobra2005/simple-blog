import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPosts } from '../data/blogData';

function PostLists() {
  return (
    <ul className="post-list">
      {Object.entries(BlogPosts).map(([slug, { title }]) => (
        <li key={slug} className="post-item">
          <Link to={`/posts/${slug}`}>
            <h3>{title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default PostLists;
