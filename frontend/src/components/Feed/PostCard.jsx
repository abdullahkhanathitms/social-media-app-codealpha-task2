import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2 } from "lucide-react";

export function PostCard({ post: initialPost, onOpenUser, onOpenPostModal }) {
  const { user: currentUser } = useAuth();
  const [post, setPost] = useState(initialPost);
  const [liked, setLiked] = useState(initialPost.liked || false);
  const [likesCount, setLikesCount] = useState(initialPost.likes || 0);
  const [showHeartBurst, setShowHeartBurst] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(initialPost.comments || []);

  async function handleToggleLike() {
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikesCount((prev) => (nextLiked ? prev + 1 : Math.max(0, prev - 1)));

    try {
      const res = await api.toggleLike(post.id);
      if (res) {
        setLiked(res.liked);
        setLikesCount(res.likes);
      }
    } catch (e) {
      console.warn("Like toggle error:", e);
    }
  }

  function handleDoubleTapMedia() {
    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 900);
    if (!liked) handleToggleLike();
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const text = commentText.trim();
    setCommentText("");

    try {
      const newComment = await api.addComment(post.id, text);
      if (newComment) {
        setComments((prev) => [...prev, newComment]);
      }
    } catch (e) {
      console.warn("Add comment error:", e);
    }
  }

  const author = post.user || {};

  return (
    <article className="post-card">
      <header className="post-card__header">
        <button
          type="button"
          className="post-card__user-btn"
          onClick={() => onOpenUser(author.id || author.customId)}
        >
          <span className="avatar avatar--ring">
            <img src={author.profileImage || "https://i.pravatar.cc/300"} alt={author.username} />
          </span>
          <span className="post-card__user-meta">
            <span className="post-card__username">
              {author.username}
              {author.verified && <CheckCircle2 size={14} className="verified-badge-icon" />}
            </span>
            <span className="post-card__time">{post.timeAgo || "just now"}</span>
          </span>
        </button>
        <button type="button" className="icon-btn post-card__menu" aria-label="More options">
          <MoreHorizontal size={20} />
        </button>
      </header>

      <div
        className="post-card__media"
        onClick={() => onOpenPostModal && onOpenPostModal(post.id)}
        onDoubleClick={handleDoubleTapMedia}
      >
        <img src={post.image} alt={post.caption || "Post photo"} loading="lazy" />
        {showHeartBurst && (
          <span className="like-burst play">
            <Heart size={80} fill="#ff3550" color="#ff3550" />
          </span>
        )}
      </div>

      <div className="post-card__actions">
        <div className="post-card__actions-left">
          <button
            type="button"
            className={`icon-btn like-btn ${liked ? "is-liked pop" : ""}`}
            onClick={handleToggleLike}
            aria-label="Like"
          >
            <Heart size={24} fill={liked ? "#ff3550" : "none"} color={liked ? "#ff3550" : "currentColor"} />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onOpenPostModal && onOpenPostModal(post.id)}
            aria-label="Comment"
          >
            <MessageCircle size={24} />
          </button>
          <button type="button" className="icon-btn" aria-label="Share">
            <Send size={24} />
          </button>
        </div>
        <button type="button" className="icon-btn" aria-label="Save">
          <Bookmark size={24} />
        </button>
      </div>

      <p className="post-card__likes">
        {likesCount.toLocaleString()} {likesCount === 1 ? "like" : "likes"}
      </p>

      {post.caption && (
        <p className="post-card__caption">
          <button
            type="button"
            className="caption-username"
            onClick={() => onOpenUser(author.id || author.customId)}
          >
            {author.username}
          </button>{" "}
          {post.caption}
        </p>
      )}

      {comments.length > 0 && (
        <div className="post-card__comments-preview">
          {comments.length > 2 && (
            <button
              type="button"
              className="post-card__view-all"
              onClick={() => onOpenPostModal && onOpenPostModal(post.id)}
            >
              View all {comments.length} comments
            </button>
          )}
          {comments.slice(-2).map((c) => (
            <p key={c.id || c.customId || Math.random()} className="comment-line">
              <strong>{c.user?.username || c.username || "user"}</strong> {c.text}
            </p>
          ))}
        </div>
      )}

      <form onSubmit={handleAddComment} className="post-card__comment-form">
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button type="submit" disabled={!commentText.trim()}>
          Post
        </button>
      </form>
    </article>
  );
}
