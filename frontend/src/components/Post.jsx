import React from 'react';
import { useParams } from 'react-router-dom';
import { BlogPosts } from '../data/blogData';

function Post() {
  const { slug } = useParams();
  const post = BlogPosts[slug];

  if (!post) {
    return <span className="error-msg">The blog post you've requested doesn't exist.</span>;
  }

  const { title, description } = post;
  return (
    <div className="post-detail">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default Post;
