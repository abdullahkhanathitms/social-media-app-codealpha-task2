import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Home, Search, Compass, Heart, PlusSquare, User, Menu, Moon, Sun, LogOut } from "lucide-react";

export function Sidebar({ activeTab, setActiveTab, onOpenCreate }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <a href="#" className="sidebar__logo-link" onClick={() => setActiveTab("home")}>
          <svg viewBox="0 0 24 24" fill="none" width="32" height="32" className="sidebar__logo-icon">
            <defs>
              <linearGradient id="igSidebarG" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#833AB4" />
                <stop offset="50%" stopColor="#FD1D1D" />
                <stop offset="100%" stopColor="#FCB045" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#igSidebarG)" strokeWidth="2.2" />
            <circle cx="12" cy="12" r="4.5" stroke="url(#igSidebarG)" strokeWidth="2.2" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igSidebarG)" />
          </svg>
          <span className="sidebar__logo-word">Sastagram</span>
        </a>
      </div>

      <nav className="sidebar__nav">
        <button
          type="button"
          className={`nav-link ${activeTab === "home" ? "is-active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          <Home size={24} />
          <span className="nav-link__label">Home</span>
        </button>

        <button
          type="button"
          className={`nav-link ${activeTab === "search" ? "is-active" : ""}`}
          onClick={() => setActiveTab("search")}
        >
          <Search size={24} />
          <span className="nav-link__label">Search</span>
        </button>

        <button
          type="button"
          className={`nav-link ${activeTab === "explore" ? "is-active" : ""}`}
          onClick={() => setActiveTab("explore")}
        >
          <Compass size={24} />
          <span className="nav-link__label">Explore</span>
        </button>

        <button
          type="button"
          className={`nav-link ${activeTab === "notifications" ? "is-active" : ""}`}
          onClick={() => setActiveTab("notifications")}
        >
          <Heart size={24} />
          <span className="nav-link__label">Notifications</span>
        </button>

        <button type="button" className="nav-link" onClick={onOpenCreate}>
          <PlusSquare size={24} />
          <span className="nav-link__label">Create</span>
        </button>

        <button
          type="button"
          className={`nav-link ${activeTab === "profile" ? "is-active" : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          <span className="nav-link__avatar-wrap">
            <img src={user?.profileImage || "https://i.pravatar.cc/300?img=68"} alt={user?.username} />
          </span>
          <span className="nav-link__label">Profile</span>
        </button>
      </nav>

      {/* Footer More Menu */}
      <div className="sidebar__more">
        <button
          type="button"
          className="nav-link nav-link--more"
          onClick={() => setShowMoreMenu(!showMoreMenu)}
        >
          <Menu size={24} />
          <span className="nav-link__label">More</span>
        </button>

        {showMoreMenu && (
          <div className="more-dropdown-menu">
            <button
              type="button"
              className="more-menu__item"
              onClick={() => {
                toggleTheme();
                setShowMoreMenu(false);
              }}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              <span>{theme === "dark" ? "Light appearance" : "Dark appearance"}</span>
            </button>

            <button
              type="button"
              className="more-menu__item more-menu__item--danger"
              onClick={() => {
                setShowMoreMenu(false);
                logout();
              }}
            >
              <LogOut size={18} />
              <span>Log out</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
