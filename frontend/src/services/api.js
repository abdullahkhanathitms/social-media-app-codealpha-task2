const API_BASE = import.meta.env.VITE_API_URL || "/api";

function getAuthHeader() {
  const token = localStorage.getItem("sastagram_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }
  return data;
}

export const api = {
  // Auth
  async register({ username, name, email, password }) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, name, email, password })
    });
    return handleResponse(res);
  },

  async login({ usernameOrEmail, password }) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usernameOrEmail, password })
    });
    return handleResponse(res);
  },

  async getMe() {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeader()
    });
    return handleResponse(res);
  },

  async logout() {
    const res = await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      headers: getAuthHeader()
    });
    return handleResponse(res);
  },

  // Users
  async getUsers() {
    const res = await fetch(`${API_BASE}/users`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async getUser(id) {
    const res = await fetch(`${API_BASE}/users/${id}`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async searchUsers(query) {
    if (!query) return [];
    const res = await fetch(`${API_BASE}/users/search?q=${encodeURIComponent(query)}`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async toggleFollow(userId) {
    const res = await fetch(`${API_BASE}/users/${userId}/follow`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() }
    });
    return handleResponse(res);
  },

  async getFollowingList() {
    const res = await fetch(`${API_BASE}/users/me/following`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  // Posts
  async getPosts() {
    const res = await fetch(`${API_BASE}/posts`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async getPostsByUser(userId) {
    const res = await fetch(`${API_BASE}/posts/user/${userId}`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async getPost(postId) {
    const res = await fetch(`${API_BASE}/posts/${postId}`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async createPost({ image, caption }) {
    const res = await fetch(`${API_BASE}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ image, caption })
    });
    return handleResponse(res);
  },

  async toggleLike(postId) {
    const res = await fetch(`${API_BASE}/posts/${postId}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() }
    });
    return handleResponse(res);
  },

  // Comments
  async getComments(postId) {
    const res = await fetch(`${API_BASE}/posts/${postId}/comments`, { headers: getAuthHeader() });
    return handleResponse(res);
  },

  async addComment(postId, text) {
    const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
      body: JSON.stringify({ text })
    });
    return handleResponse(res);
  },

  // Notifications
  async getNotifications() {
    const res = await fetch(`${API_BASE}/notifications`, { headers: getAuthHeader() });
    return handleResponse(res);
  }
};
