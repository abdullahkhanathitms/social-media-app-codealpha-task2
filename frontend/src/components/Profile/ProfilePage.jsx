import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import { CheckCircle2, Grid, Heart, MessageCircle } from "lucide-react";

export function ProfilePage({ targetUserId, onOpenPostModal }) {
  const { user: currentUser, isFollowing, toggleFollow } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const effectiveUserId = targetUserId || currentUser?.id || currentUser?.customId || "u1";
  const isSelf =
    currentUser &&
    (currentUser.id === effectiveUserId || currentUser.customId === effectiveUserId);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getUser(effectiveUserId),
      api.getPostsByUser(effectiveUserId)
    ])
      .then(([userData, postsData]) => {
        setProfileUser(userData || currentUser);
        setPosts(postsData || []);
      })
      .catch((err) => console.warn("Profile fetch error:", err))
      .finally(() => setLoading(false));
  }, [effectiveUserId, currentUser]);

  if (loading) {
    return <div className="loading-spinner-box">Loading profile...</div>;
  }

  const u = profileUser || currentUser || {};
  const following = isFollowing(u.id || u.customId);

  return (
    <div className="main-content__inner main-content__inner--wide">
      {/* Profile Header */}
      <header className="profile-header">
        <div className="profile-header__avatar-wrap">
          <div className="avatar avatar--xl avatar--ring">
            <img src={u.profileImage || "https://i.pravatar.cc/300?img=68"} alt={u.username} />
          </div>
        </div>

        <div className="profile-header__info">
          <div className="profile-header__top-row">
            <h1 className="profile-header__username">
              {u.username}
              {u.verified && <CheckCircle2 size={20} className="verified-badge-icon" />}
            </h1>
            <div className="profile-header__actions">
              {isSelf ? (
                <button type="button" className="btn btn--secondary">Edit profile</button>
              ) : (
                <button
                  type="button"
                  className={`btn ${following ? "btn--following" : "btn--follow"}`}
                  onClick={() => toggleFollow(u.id || u.customId)}
                >
                  {following ? "Following" : "Follow"}
                </button>
              )}
            </div>
          </div>

          <ul className="profile-header__stats">
            <li>
              <strong>{posts.length}</strong> posts
            </li>
            <li>
              <strong>{(u.followers || 0).toLocaleString()}</strong> followers
            </li>
            <li>
              <strong>{(u.following || 0).toLocaleString()}</strong> following
            </li>
          </ul>

          <div className="profile-header__bio">
            <p className="profile-name">{u.name}</p>
            {u.bio && <p className="bio-text">{u.bio}</p>}
            {u.website && (
              <a
                href={u.website.startsWith("http") ? u.website : `https://${u.website}`}
                target="_blank"
                rel="noreferrer"
                className="bio-website"
              >
                🔗 {u.website}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Grid Tabs */}
      <div className="profile-tabs">
        <button type="button" className="profile-tab is-active">
          <Grid size={16} /> POSTS
        </button>
      </div>

      {/* Profile Grid */}
      {posts.length === 0 ? (
        <div className="empty-feed-box">No posts yet</div>
      ) : (
        <div className="profile-grid">
          {posts.map((post) => (
            <div
              key={post.id || post.customId}
              className="profile-grid-item"
              onClick={() => onOpenPostModal && onOpenPostModal(post.id)}
            >
              <img src={post.image} alt={post.caption || "Post photo"} loading="lazy" />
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
      )}
    </div>
  );
}
