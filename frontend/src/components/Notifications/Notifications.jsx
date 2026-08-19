import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { Heart, MessageCircle, UserPlus } from "lucide-react";

export function Notifications({ onOpenUser }) {
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getNotifications()
      .then((data) => setNotifs(data || []))
      .catch((err) => console.warn("Notif fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="main-content__inner">
      <h1 className="page-title">Notifications</h1>
      {loading ? (
        <div className="loading-spinner-box">Loading notifications...</div>
      ) : notifs.length === 0 ? (
        <div className="empty-feed-box">No notifications yet</div>
      ) : (
        <div className="notifications-list">
          {notifs.map((n) => {
            const u = n.user || {};
            return (
              <div key={n.id || n.customId} className="notif-card">
                <button
                  type="button"
                  className="avatar"
                  onClick={() => onOpenUser(u.id || u.customId)}
                >
                  <img src={u.profileImage || "https://i.pravatar.cc/300"} alt={u.username} />
                </button>
                <div className="notif-card__text">
                  <strong onClick={() => onOpenUser(u.id || u.customId)} className="notif-username">
                    {u.username}
                  </strong>{" "}
                  {n.type === "like" && "liked your post."}
                  {n.type === "comment" && `commented: "${n.text || ""}"`}
                  {n.type === "follow" && "started following you."}
                  <span className="notif-card__time"> · {n.timeAgo || "1h"}</span>
                </div>
                <div className={`notif-icon notif-icon--${n.type}`}>
                  {n.type === "like" && <Heart size={14} fill="#fff" />}
                  {n.type === "comment" && <MessageCircle size={14} fill="#fff" />}
                  {n.type === "follow" && <UserPlus size={14} />}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
