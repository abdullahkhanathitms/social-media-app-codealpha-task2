/* ============================================================
   Sastagram — data.js (Express API Integration & Auth)
   ------------------------------------------------------------
   Communicates with the Node/Express + Mongoose backend API
   at /api with authentication (login, register, logout) and
   localStorage session persistence.
   ============================================================ */

(function (global) {
  "use strict";

  const API_BASE = window.location.origin.startsWith("http")
    ? "/api"
    : "http://localhost:5000/api";

  let activeToken = localStorage.getItem("sastagram_token") || "u1";
  let activeUserCache = null;

  // Persistent local cache for follows and likes
  let followingCache = [];
  let likedPostsCache = [];

  try {
    const savedFollows = localStorage.getItem("sastagram_following");
    if (savedFollows) followingCache = JSON.parse(savedFollows);

    const savedLikes = localStorage.getItem("sastagram_likes");
    if (savedLikes) likedPostsCache = JSON.parse(savedLikes);
  } catch (e) {
    console.warn("Could not load local cache", e);
  }

  function saveCache() {
    try {
      localStorage.setItem("sastagram_following", JSON.stringify(followingCache));
      localStorage.setItem("sastagram_likes", JSON.stringify(likedPostsCache));
    } catch (e) {
      console.warn("Could not save local cache", e);
    }
  }

  function apiFetch(endpoint, options = {}) {
    const url = API_BASE + endpoint;
    const headers = Object.assign(
      {
        "Content-Type": "application/json",
        Authorization: `Bearer ${activeToken}`
      },
      options.headers
    );

    const config = Object.assign({}, options, { headers });
    return fetch(url, config)
      .then((res) => {
        if (!res.ok) {
          return res.json().then((err) => {
            throw new Error(err.message || `HTTP ${res.status}`);
          });
        }
        return res.json();
      })
      .catch((err) => {
        console.warn(`SastaAPI request failed [${endpoint}]:`, err.message);
        throw err;
      });
  }

  function safeFetch(endpoint, options = {}) {
    return apiFetch(endpoint, options).catch(() => null);
  }

  // Sync follow list on init
  safeFetch(`/users/me/following?currentUserId=${activeToken}`).then((list) => {
    if (Array.isArray(list)) {
      followingCache = list;
      saveCache();
    }
  });

  function timeAgo(iso) {
    if (!iso) return "just now";
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.max(1, Math.floor(diffMs / 60000));
    if (mins < 60) return mins + "m";
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + "h";
    const days = Math.floor(hrs / 24);
    if (days < 7) return days + "d";
    const weeks = Math.floor(days / 7);
    if (weeks < 5) return weeks + "w";
    return Math.floor(days / 30) + "mo";
  }

  /* ---------------------------------------------------------
     Public API
     --------------------------------------------------------- */

  const SastaAPI = {
    get CURRENT_USER_ID() {
      return activeToken;
    },

    // AUTH
    register({ username, name, email, password }) {
      return apiFetch("/users/register", {
        method: "POST",
        body: JSON.stringify({ username, name, email, password })
      }).then((res) => {
        if (res && res.token) {
          activeToken = res.token;
          localStorage.setItem("sastagram_token", activeToken);
          activeUserCache = res.user;
          window.dispatchEvent(new CustomEvent("sastagram:authChange", { detail: { user: res.user } }));
        }
        return res;
      });
    },

    login({ usernameOrEmail, password }) {
      return apiFetch("/users/login", {
        method: "POST",
        body: JSON.stringify({ usernameOrEmail, password })
      }).then((res) => {
        if (res && res.token) {
          activeToken = res.token;
          localStorage.setItem("sastagram_token", activeToken);
          activeUserCache = res.user;
          window.dispatchEvent(new CustomEvent("sastagram:authChange", { detail: { user: res.user } }));
        }
        return res;
      });
    },

    logout() {
      return apiFetch("/users/logout", { method: "POST" })
        .catch(() => null)
        .then(() => {
          localStorage.removeItem("sastagram_token");
          activeToken = "u1"; // Reset to default guest
          activeUserCache = null;
          window.dispatchEvent(new CustomEvent("sastagram:authChange", { detail: { user: null } }));
          return { success: true };
        });
    },

    // USERS
    getUsers() {
      return safeFetch("/users").then((users) => users || []);
    },

    getUser(id) {
      return safeFetch(`/users/${id}`);
    },

    getCurrentUser() {
      return safeFetch(`/users/me?token=${activeToken}`).then((user) => {
        if (user) activeUserCache = user;
        return (
          user ||
          activeUserCache || {
            id: activeToken,
            username: "abdullah",
            name: "Abdullah Khan",
            profileImage: "https://i.pravatar.cc/300?img=68"
          }
        );
      });
    },

    // POSTS
    getPosts() {
      return safeFetch(`/posts?currentUserId=${activeToken}`).then((posts) => {
        if (!posts) return [];
        posts.forEach((p) => {
          if (p.liked && !likedPostsCache.includes(p.id)) likedPostsCache.push(p.id);
        });
        saveCache();
        return posts;
      });
    },

    getPostsByUser(userId) {
      return safeFetch(`/posts/user/${userId}?currentUserId=${activeToken}`).then((posts) => posts || []);
    },

    getPost(postId) {
      return safeFetch(`/posts/${postId}?currentUserId=${activeToken}`);
    },

    createPost({ image, caption }) {
      return apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ image, caption, userId: activeToken })
      });
    },

    toggleLike(postId) {
      return apiFetch(`/posts/${postId}/like`, {
        method: "POST",
        body: JSON.stringify({ currentUserId: activeToken })
      }).then((res) => {
        if (res) {
          if (res.liked) {
            if (!likedPostsCache.includes(postId)) likedPostsCache.push(postId);
          } else {
            likedPostsCache = likedPostsCache.filter((id) => id !== postId);
          }
          saveCache();
        }
        return res;
      });
    },

    isLiked(postId) {
      return likedPostsCache.includes(postId);
    },

    // COMMENTS
    getComments(postId) {
      return safeFetch(`/posts/${postId}/comments`).then((comments) => comments || []);
    },

    addComment(postId, text) {
      return apiFetch(`/posts/${postId}/comments`, {
        method: "POST",
        body: JSON.stringify({ text, userId: activeToken })
      });
    },

    // FOLLOW
    toggleFollow(userId) {
      return apiFetch(`/users/${userId}/follow`, {
        method: "POST",
        body: JSON.stringify({ currentUserId: activeToken })
      }).then((res) => {
        if (res) {
          if (res.following) {
            if (!followingCache.includes(userId)) followingCache.push(userId);
          } else {
            followingCache = followingCache.filter((id) => id !== userId);
          }
          saveCache();
          window.dispatchEvent(
            new CustomEvent("sastagram:followChange", {
              detail: { userId, following: res.following, followers: res.followers }
            })
          );
        }
        return res;
      });
    },

    isFollowing(userId) {
      return followingCache.includes(userId);
    },

    getFollowingCount() {
      return followingCache.length;
    },

    // NOTIFICATIONS
    getNotifications() {
      return safeFetch(`/notifications?currentUserId=${activeToken}`).then((notifs) => notifs || []);
    },

    // SEARCH
    searchUsers(query) {
      return safeFetch(`/users/search?q=${encodeURIComponent(query)}`).then((results) => results || []);
    },

    timeAgo
  };

  global.SastaAPI = SastaAPI;
})(window);
