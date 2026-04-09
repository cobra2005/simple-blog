import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Home from './components/Home';
import About from './components/About';
import Posts from './components/Posts';
import PostLists from './components/PostLists';
import Post from './components/Post';
import Login from './components/Login';
import Stats from './components/Stats';
import NoMatch from './components/NoMatch';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<AppLayout user={user} onLogout={() => setUser(null)} />}>
        <Route index element={<Home />} />
        <Route path="posts" element={<Posts />}>
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="login" element={<Login onLogin={(u) => setUser(u)} />} />
        <Route path="stats" element={<Stats user={user} />} />
        <Route path="*" element={<NoMatch />} />
      </Route>
    </Routes>
  );
}

export default App;
