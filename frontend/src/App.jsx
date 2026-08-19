import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import { AuthPage } from "./components/Auth/AuthPage";
import { Sidebar } from "./components/Navigation/Sidebar";
import { MobileTopbar } from "./components/Navigation/MobileTopbar";
import { BottomNav } from "./components/Navigation/BottomNav";
import { Feed } from "./components/Feed/Feed";
import { ProfilePage } from "./components/Profile/ProfilePage";
import { Explore } from "./components/Explore/Explore";
import { Search } from "./components/Search/Search";
import { Notifications } from "./components/Notifications/Notifications";
import { CreatePostModal } from "./components/Modals/CreatePostModal";
import { PostDetailModal } from "./components/Modals/PostDetailModal";

export function App() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("home"); // 'home', 'search', 'explore', 'notifications', 'profile'
  const [targetProfileUserId, setTargetProfileUserId] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activePostIdModal, setActivePostIdModal] = useState(null);

  if (loading) {
    return (
      <div className="full-screen-loader">
        <svg viewBox="0 0 24 24" fill="none" width="56" height="56" className="loader-logo-icon">
          <defs>
            <linearGradient id="igLoaderG" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#833AB4" />
              <stop offset="50%" stopColor="#FD1D1D" />
              <stop offset="100%" stopColor="#FCB045" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" stroke="url(#igLoaderG)" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="4.5" stroke="url(#igLoaderG)" strokeWidth="2.2" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="url(#igLoaderG)" />
        </svg>
        <span className="loader-text">Sastagram</span>
      </div>
    );
  }

  // Default to Auth Landing screen when logged out!
  if (!user) {
    return <AuthPage />;
  }

  function handleOpenUser(userId) {
    setTargetProfileUserId(userId);
    setActiveTab("profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === "profile") setTargetProfileUserId(user.id || user.customId);
          setActiveTab(tab);
        }}
        onOpenCreate={() => setShowCreateModal(true)}
      />

      <MobileTopbar onOpenNotifications={() => setActiveTab("notifications")} />

      <main className="main-content">
        {activeTab === "home" && (
          <Feed
            onOpenUser={handleOpenUser}
            onOpenPostModal={(id) => setActivePostIdModal(id)}
          />
        )}
        {activeTab === "search" && (
          <Search onOpenUser={handleOpenUser} />
        )}
        {activeTab === "explore" && (
          <Explore onOpenPostModal={(id) => setActivePostIdModal(id)} />
        )}
        {activeTab === "notifications" && (
          <Notifications onOpenUser={handleOpenUser} />
        )}
        {activeTab === "profile" && (
          <ProfilePage
            targetUserId={targetProfileUserId}
            onOpenPostModal={(id) => setActivePostIdModal(id)}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          if (tab === "profile") setTargetProfileUserId(user.id || user.customId);
          setActiveTab(tab);
        }}
        onOpenCreate={() => setShowCreateModal(true)}
      />

      {/* Modals */}
      {showCreateModal && (
        <CreatePostModal
          onClose={() => setShowCreateModal(false)}
          onCreated={() => {
            setActiveTab("home");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}

      {activePostIdModal && (
        <PostDetailModal
          postId={activePostIdModal}
          onClose={() => setActivePostIdModal(null)}
          onOpenUser={handleOpenUser}
        />
      )}
    </div>
  );
}
export default App;
