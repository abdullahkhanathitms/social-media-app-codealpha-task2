import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Heart, MessageCircle } from "lucide-react";

export function Explore({ onOpenPostModal }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getPosts()
      .then((data) => setPosts(data || []))
      .catch((err) => console.warn("Explore fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="loading-spinner-box">Loading explore...</div>;
  }

  return (
    <div className="main-content__inner main-content__inner--wide">
      <h1 className="page-title">Explore</h1>
      <div className="profile-grid explore-grid">
        {posts.map((post) => (
          <div
            key={post.id || post.customId}
            className="profile-grid-item"
            onClick={() => onOpenPostModal && onOpenPostModal(post.id)}
          >
            <img src={post.image} alt={post.caption || "Explore photo"} loading="lazy" />
            <div className="profile-grid-overlay">
              <span>
                <Heart size={18} fill="#fff" /> {post.likes || 0}
              </span>
              <span>
                <MessageCircle size={18} fill="#fff" /> {post.comments?.length || 0}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
