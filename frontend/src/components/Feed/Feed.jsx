import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import { PostCard } from "./PostCard";
import { CheckCircle2 } from "lucide-react";

export function Feed({ onOpenUser, onOpenPostModal }) {
  const { user: currentUser, isFollowing, toggleFollow } = useAuth();
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([api.getPosts(), api.getUsers()])
      .then(([postsData, usersData]) => {
        setPosts(postsData || []);
        setUsers(usersData || []);
      })
      .catch((err) => console.warn("Feed fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const suggestions = users.filter(
    (u) => u.id !== currentUser?.id && u.customId !== currentUser?.customId
  ).slice(0, 5);

  return (
    <div className="feed-layout">
      {/* Main Feed Content */}
      <div className="main-content__inner">
        {/* Stories Rail */}
        <div className="stories-rail">
          {users.slice(0, 8).map((u) => (
            <button
              key={u.id || u.customId}
              type="button"
              className="story-item"
              onClick={() => onOpenUser(u.id || u.customId)}
            >
              <div className="story-avatar-wrap">
                <img src={u.profileImage} alt={u.username} />
              </div>
              <span className="story-username">{u.username}</span>
            </button>
          ))}
        </div>

        {/* Posts List */}
        {loading ? (
          <div className="loading-spinner-box">Loading Sastagram feed...</div>
        ) : posts.length === 0 ? (
          <div className="empty-feed-box">No posts yet. Be the first to share a photo!</div>
        ) : (
          <section className="feed-posts-list">
            {posts.map((post) => (
              <PostCard
                key={post.id || post.customId}
                post={post}
                onOpenUser={onOpenUser}
                onOpenPostModal={onOpenPostModal}
              />
            ))}
          </section>
        )}
      </div>

      {/* Right Panel Suggestions */}
      <aside className="right-panel">
        <div className="right-panel__current-user">
          <button
            type="button"
            className="current-user-card-btn"
            onClick={() => onOpenUser(currentUser?.id || currentUser?.customId)}
          >
            <span className="avatar avatar--lg">
              <img
                src={currentUser?.profileImage || "https://i.pravatar.cc/300?img=68"}
                alt={currentUser?.username}
              />
            </span>
            <div className="right-panel__current-user-meta">
              <p className="right-panel__current-username">{currentUser?.username || "user"}</p>
              <p className="right-panel__current-name">{currentUser?.name || "Full Name"}</p>
            </div>
          </button>
          <button
            type="button"
            className="right-panel__switch"
            onClick={() => onOpenUser(currentUser?.id || currentUser?.customId)}
          >
            View
          </button>
        </div>

        <div className="right-panel__suggestions-head">
          <h2>Suggested for you</h2>
        </div>

        <ul className="suggestions-list">
          {suggestions.map((sug) => {
            const following = isFollowing(sug.id || sug.customId);
            return (
              <li key={sug.id || sug.customId} className="suggestion-item">
                <button
                  type="button"
                  className="suggestion-user-btn"
                  onClick={() => onOpenUser(sug.id || sug.customId)}
                >
                  <span className="avatar">
                    <img src={sug.profileImage} alt={sug.username} />
                  </span>
                  <div className="suggestion-meta">
                    <p className="suggestion-username">
                      {sug.username}
                      {sug.verified && <CheckCircle2 size={12} className="verified-badge-icon" />}
                    </p>
                    <p className="suggestion-sub">Suggested for you</p>
                  </div>
                </button>
                <button
                  type="button"
                  className={`btn ${following ? "btn--following" : "btn--follow"}`}
                  onClick={() => toggleFollow(sug.id || sug.customId)}
                >
                  {following ? "Following" : "Follow"}
                </button>
              </li>
            );
          })}
        </ul>

        <p className="right-panel__footer">
          Sastagram · Task 2 internship build<br />Frontend (React) & Backend (Express/Mongoose) live.
        </p>
      </aside>
    </div>
  );
}
