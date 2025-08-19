'use client';

import Image from "next/image";
import styles from "./page.module.css";
import { useEffect, useState } from "react";

export default function Home() {
    const [result, setResult] = useState(null);

  const handleCreate = async () => {
        const res = await fetch('/api/create', { method: 'POST' });
        const data = await res.json();
        setResult(data);
    };

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await res.json();
      setPosts(data.slice(0, 5));
    };
    fetchPosts();
  }, []);

  return (
    <div>
      <ul style={{display: "flex", flexDirection: "row", gap: "10px", listStyleType: "none"}}>
        <li>
          <a href="/mui/drawer">drawer</a>
        </li>
        <li>
          <a href="/mui/button">button</a>
        </li>
        <li>
          <a href="/mui/card">card</a>
        </li>
        <li>
          <a href="/mui/dialog">dialog</a>
        </li>
        <li>
          <a href="/mui/typography">typography</a>
        </li>
        <li>
          <a href="/mui/navigation/appbar">navigation/appbar</a>
        </li>
        <li>
          <a href="/mui/navigation/tabs">navigation/tabs</a>
        </li>
        <li>
          <a href="/profile/jenil">/profile/[username]</a>
        </li>
        <li>
          <a href="/blog/101">/blog/[id]</a>
        </li>
      </ul>

      

      <div>
        <h2>Posts</h2>
        <ul>
          {posts.map(post => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>

        <div>
        <button onClick={handleCreate}>Create Post</button>
        {result && (
          <pre>{JSON.stringify(result, null, 2)}</pre>
        )}
      </div>
      </div>
    </div>
  );
}



