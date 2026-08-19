import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("sastagram_token") || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [followingIds, setFollowingIds] = useState([]);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setFollowingIds([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    api.getMe()
      .then((userData) => {
        setUser(userData);
        return api.getFollowingList();
      })
      .then((list) => {
        if (Array.isArray(list)) setFollowingIds(list);
      })
      .catch((err) => {
        console.warn("Session restore error:", err.message);
        logout();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  async function login({ usernameOrEmail, password }) {
    const res = await api.login({ usernameOrEmail, password });
    if (res.token && res.user) {
      localStorage.setItem("sastagram_token", res.token);
      setToken(res.token);
      setUser(res.user);
    }
    return res;
  }

  async function register({ username, name, email, password }) {
    const res = await api.register({ username, name, email, password });
    if (res.token && res.user) {
      localStorage.setItem("sastagram_token", res.token);
      setToken(res.token);
      setUser(res.user);
    }
    return res;
  }

  function logout() {
    localStorage.removeItem("sastagram_token");
    setToken(null);
    setUser(null);
    setFollowingIds([]);
    api.logout().catch(() => {});
  }

  async function toggleFollow(targetUserId) {
    if (!user) return;
    const res = await api.toggleFollow(targetUserId);
    if (res) {
      setFollowingIds((prev) =>
        res.following ? [...prev, targetUserId] : prev.filter((id) => id !== targetUserId)
      );
      if (user.id === targetUserId || user.customId === targetUserId) {
        setUser((prev) => (prev ? { ...prev, followers: res.followers } : null));
      }
    }
    return res;
  }

  function isFollowing(targetUserId) {
    return followingIds.includes(targetUserId);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        setUser,
        loading,
        login,
        register,
        logout,
        followingIds,
        toggleFollow,
        isFollowing
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
