import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import { Search as SearchIcon, CheckCircle2 } from "lucide-react";

export function Search({ onOpenUser }) {
  const { isFollowing, toggleFollow } = useAuth();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      api.searchUsers(query)
        .then((res) => setResults(res || []))
        .catch((err) => console.warn("Search error:", err))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="main-content__inner">
      <h1 className="page-title">Search</h1>
      <div className="search-box">
        <SearchIcon size={20} className="search-icon" />
        <input
          type="text"
          placeholder="Search users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="search-results-list">
        {loading ? (
          <div className="search-hint">Searching...</div>
        ) : query && results.length === 0 ? (
          <div className="search-hint">No accounts found for "{query}"</div>
        ) : !query ? (
          <div className="search-hint">Type a username or full name above</div>
        ) : (
          results.map((user) => {
            const following = isFollowing(user.id || user.customId);
            return (
              <div key={user.id || user.customId} className="search-user-card">
                <button
                  type="button"
                  className="search-user-info-btn"
                  onClick={() => onOpenUser(user.id || user.customId)}
                >
                  <span className="avatar">
                    <img src={user.profileImage} alt={user.username} />
                  </span>
                  <div className="search-user-meta">
                    <p className="search-username">
                      {user.username}
                      {user.verified && <CheckCircle2 size={14} className="verified-badge-icon" />}
                    </p>
                    <p className="search-fullname">{user.name}</p>
                  </div>
                </button>
                <button
                  type="button"
                  className={`btn ${following ? "btn--following" : "btn--follow"}`}
                  onClick={() => toggleFollow(user.id || user.customId)}
                >
                  {following ? "Following" : "Follow"}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
