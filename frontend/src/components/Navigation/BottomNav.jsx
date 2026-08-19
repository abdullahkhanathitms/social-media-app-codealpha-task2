import React from "react";
import { useAuth } from "../../context/AuthContext";
import { Home, Search, PlusSquare, Heart } from "lucide-react";

export function BottomNav({ activeTab, setActiveTab, onOpenCreate }) {
  const { user } = useAuth();

  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className={`bottom-nav__link ${activeTab === "home" ? "is-active" : ""}`}
        onClick={() => setActiveTab("home")}
      >
        <Home size={24} />
      </button>

      <button
        type="button"
        className={`bottom-nav__link ${activeTab === "search" ? "is-active" : ""}`}
        onClick={() => setActiveTab("search")}
      >
        <Search size={24} />
      </button>

      <button type="button" className="bottom-nav__link" onClick={onOpenCreate}>
        <PlusSquare size={24} />
      </button>

      <button
        type="button"
        className={`bottom-nav__link ${activeTab === "notifications" ? "is-active" : ""}`}
        onClick={() => setActiveTab("notifications")}
      >
        <Heart size={24} />
      </button>

      <button
        type="button"
        className={`bottom-nav__link ${activeTab === "profile" ? "is-active" : ""}`}
        onClick={() => setActiveTab("profile")}
      >
        <span className="bottom-nav__avatar">
          <img src={user?.profileImage || "https://i.pravatar.cc/300?img=68"} alt={user?.username} />
        </span>
      </button>
    </nav>
  );
}
