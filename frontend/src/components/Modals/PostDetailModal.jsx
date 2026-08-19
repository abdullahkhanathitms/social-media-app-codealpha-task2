import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { X, Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";

export function PostDetailModal({ postId, onClose, onOpenUser }) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!postId) return;
    setLoading(true);
    Promise.all([api.getPost(postId), api.getComments(postId)])
      .then(([postData, commentsData]) => {
        setPost(postData);
        setLiked(postData?.liked || false);
        setLikesCount(postData?.likes || 0);
        setComments(commentsData || []);
      })
      .catch((err) => console.warn("Detail fetch error:", err))
      .finally(() => setLoading(false));
  }, [postId]);

  async function handleToggleLike() {
    const next = !liked;
    setLiked(next);
    setLikesCount((prev) => (next ? prev + 1 : Math.max(0, prev - 1)));
    try {
      const res = await api.toggleLike(postId);
      if (res) {
        setLiked(res.liked);
        setLikesCount(res.likes);
      }
    } catch (e) {
      console.warn("Like error:", e);
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    const text = commentText.trim();
    setCommentText("");
    try {
      const newComment = await api.addComment(postId, text);
      if (newComment) {
        setComments((prev) => [...prev, newComment]);
      }
    } catch (e) {
      console.warn("Add comment error:", e);
    }
  }

  if (loading) {
    return (
      <div className="modal-backdrop">
        <div className="loading-spinner-box">Loading post details...</div>
      </div>
    );
  }

  if (!post) return null;

  const author = post.user || {};

  return (
    <div className="modal-backdrop">
      <div className="modal__panel post-modal__panel">
        <button type="button" className="icon-btn modal__close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="post-modal__media">
          <img src={post.image} alt={post.caption || "Post detail"} />
        </div>

        <div className="post-modal__side">
          <header className="post-modal__header">
            <button
              type="button"
              className="avatar"
              onClick={() => {
                onClose();
                onOpenUser(author.id || author.customId);
              }}
            >
              <img src={author.profileImage || "https://i.pravatar.cc/300"} alt={author.username} />
            </button>
            <div className="post-modal__header-meta">
              <button
                type="button"
                className="post-modal__username"
                onClick={() => {
                  onClose();
                  onOpenUser(author.id || author.customId);
                }}
              >
                {author.username}
              </button>
              <div className="post-card__time">{post.timeAgo || "just now"}</div>
            </div>
            <button type="button" className="icon-btn" aria-label="More">
              <MoreHorizontal size={20} />
            </button>
          </header>

          <div className="post-modal__comments">
            {post.caption && (
              <div className="post-modal__caption">
                <strong>{author.username}</strong> {post.caption}
              </div>
            )}

            <ul className="modal-comment-list">
              {comments.map((c) => (
                <li key={c.id || c.customId || Math.random()} className="modal-comment-item">
                  <span className="comment-avatar">
                    <img src={c.user?.profileImage || "https://i.pravatar.cc/300"} alt="" />
                  </span>
                  <div className="comment-text-wrap">
                    <strong>{c.user?.username || c.username || "user"}</strong> {c.text}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <footer className="post-modal__footer">
            <div className="post-modal__actions">
              <div className="post-card__actions-left">
                <button
                  type="button"
                  className={`icon-btn like-btn ${liked ? "is-liked" : ""}`}
                  onClick={handleToggleLike}
                >
                  <Heart size={24} fill={liked ? "#ff3550" : "none"} color={liked ? "#ff3550" : "currentColor"} />
                </button>
                <button type="button" className="icon-btn">
                  <MessageCircle size={24} />
                </button>
                <button type="button" className="icon-btn">
                  <Send size={24} />
                </button>
              </div>
              <button type="button" className="icon-btn">
                <Bookmark size={24} />
              </button>
            </div>

            <p className="post-modal__likes">
              {likesCount.toLocaleString()} {likesCount === 1 ? "like" : "likes"}
            </p>

            <form onSubmit={handleAddComment} className="post-modal__comment-form">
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
          </footer>
        </div>
      </div>
    </div>
  );
}
