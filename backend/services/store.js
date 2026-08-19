const { isDbConnected } = require("../config/db");
const User = require("../models/User");
const Post = require("../models/Post");
const Comment = require("../models/Comment");
const Follow = require("../models/Follow");
const Notification = require("../models/Notification");
const timeAgo = require("../utils/timeAgo");

// In-Memory Seed Data Fallback
const MEMORY = {
  users: [
    { customId: "u1", username: "abdullah", email: "abdullah@sastagram.dev", password: "password123", name: "Abdullah Khan", profileImage: "https://i.pravatar.cc/300?img=68", bio: "Full-Stack & CMS Developer. Building Sastagram for fun.", website: "abdullah.dev", followers: 0, following: 0, verified: true, isCurrentUser: true },
    { customId: "u2", username: "alexjohn", email: "alex@sastagram.dev", password: "password123", name: "Alex Johnson", profileImage: "https://i.pravatar.cc/300?img=12", bio: "Landscape photographer 🏔️ | Based in Denver", website: "alexjohn.photo", followers: 18200, following: 214, verified: true },
    { customId: "u3", username: "sarah.codes", email: "sarah@sastagram.dev", password: "password123", name: "Sarah Malik", profileImage: "https://i.pravatar.cc/300?img=47", bio: "Frontend engineer. Coffee-powered.", website: "sarahcodes.dev", followers: 5600, following: 512, verified: false },
    { customId: "u4", username: "daniel_ux", email: "daniel@sastagram.dev", password: "password123", name: "Daniel Osei", profileImage: "https://i.pravatar.cc/300?img=15", bio: "Product designer @ a startup you've never heard of", website: "", followers: 3120, following: 180, verified: false },
    { customId: "u5", username: "emma.travels", email: "emma@sastagram.dev", password: "password123", name: "Emma Wright", profileImage: "https://i.pravatar.cc/300?img=32", bio: "48 countries and counting ✈️", website: "emmawright.travel", followers: 41200, following: 892, verified: true },
    { customId: "u6", username: "michael.k", email: "michael@sastagram.dev", password: "password123", name: "Michael Kim", profileImage: "https://i.pravatar.cc/300?img=51", bio: "Street food is the best food.", website: "", followers: 980, following: 340, verified: false },
    { customId: "u7", username: "sophia.arts", email: "sophia@sastagram.dev", password: "password123", name: "Sophia Rossi", profileImage: "https://i.pravatar.cc/300?img=44", bio: "Illustrator & ceramicist 🎨", website: "sophiarossi.art", followers: 9800, following: 267, verified: false },
    { customId: "u8", username: "james.builds", email: "james@sastagram.dev", password: "password123", name: "James Carter", profileImage: "https://i.pravatar.cc/300?img=59", bio: "Woodworking, slowly.", website: "", followers: 1450, following: 120, verified: false },
    { customId: "u9", username: "olivia.runs", email: "olivia@sastagram.dev", password: "password123", name: "Olivia Bennett", profileImage: "https://i.pravatar.cc/300?img=29", bio: "Marathoner. Currently training for Boston.", website: "", followers: 6700, following: 431, verified: false },
    { customId: "u10", username: "alexsmith", email: "alexsmith@sastagram.dev", password: "password123", name: "Alex Smith", profileImage: "https://i.pravatar.cc/300?img=14", bio: "Motion designer", website: "", followers: 2200, following: 199, verified: false },
    { customId: "u11", username: "priya.eats", email: "priya@sastagram.dev", password: "password123", name: "Priya Nair", profileImage: "https://i.pravatar.cc/300?img=25", bio: "Home cook documenting every recipe.", website: "priyaeats.kitchen", followers: 15300, following: 654, verified: true },
    { customId: "u12", username: "leo.codes", email: "leo@sastagram.dev", password: "password123", name: "Leo Fischer", profileImage: "https://i.pravatar.cc/300?img=53", bio: "Backend dev, occasional hiker", website: "", followers: 870, following: 90, verified: false }
  ],
  posts: [
    { customId: "p1", userId: "u2", image: "https://picsum.photos/id/1015/900/1100", caption: "Golden hour in the valley. Worth the 4am wake up call ⛰️", likes: 1248, likedBy: [], createdAt: new Date("2026-08-17T06:00:00Z") },
    { customId: "p2", userId: "u3", image: "https://picsum.photos/id/1050/900/900", caption: "Shipped a redesign this week. New portfolio soon 👀", likes: 842, likedBy: [], createdAt: new Date("2026-08-17T04:30:00Z") },
    { customId: "p3", userId: "u5", image: "https://picsum.photos/id/1016/900/1125", caption: "Somewhere over the Atlas mountains 🌍", likes: 3021, likedBy: [], createdAt: new Date("2026-08-16T22:00:00Z") },
    { customId: "p4", userId: "u7", image: "https://picsum.photos/id/1025/900/900", caption: "New mugs, fresh off the kiln 🏺", likes: 654, likedBy: [], createdAt: new Date("2026-08-16T19:15:00Z") },
    { customId: "p5", userId: "u6", image: "https://picsum.photos/id/1080/900/1000", caption: "Best street tacos I've had all year, no contest.", likes: 511, likedBy: [], createdAt: new Date("2026-08-16T15:40:00Z") },
    { customId: "p6", userId: "u9", image: "https://picsum.photos/id/1015/900/700", caption: "18 miles down, 8 to go. Boston, here we come 🏃", likes: 1975, likedBy: [], createdAt: new Date("2026-08-16T11:05:00Z") },
    { customId: "p7", userId: "u11", image: "https://picsum.photos/id/292/900/900", caption: "Sunday dal makhani, simmered for 6 hours 🍲", likes: 2210, likedBy: [], createdAt: new Date("2026-08-15T18:20:00Z") },
    { customId: "p8", userId: "u4", image: "https://picsum.photos/id/1069/900/1125", caption: "Wireframes to pixels. Case study dropping next week.", likes: 733, likedBy: [], createdAt: new Date("2026-08-15T13:00:00Z") }
  ],
  comments: [
    { customId: "c1", postId: "p1", userId: "u5", text: "This looks amazing 🔥", createdAt: new Date("2026-08-17T06:20:00Z") },
    { customId: "c2", postId: "p1", userId: "u4", text: "Great shot!", createdAt: new Date("2026-08-17T06:45:00Z") },
    { customId: "c3", postId: "p1", userId: "u9", text: "Where is this exactly? Need to add it to my list", createdAt: new Date("2026-08-17T07:02:00Z") },
    { customId: "c4", postId: "p1", userId: "u3", text: "The colors on this are unreal", createdAt: new Date("2026-08-17T07:30:00Z") },
    { customId: "c5", postId: "p2", userId: "u1", text: "Can't wait to see it live", createdAt: new Date("2026-08-17T05:00:00Z") },
    { customId: "c6", postId: "p2", userId: "u10", text: "The typography choices 👌", createdAt: new Date("2026-08-17T05:20:00Z") },
    { customId: "c7", postId: "p3", userId: "u2", text: "Bucket list destination right here", createdAt: new Date("2026-08-16T22:40:00Z") },
    { customId: "c8", postId: "p4", userId: "u1", text: "Need one of these on my desk", createdAt: new Date("2026-08-16T19:50:00Z") },
    { customId: "c9", postId: "p5", userId: "u12", text: "Now I'm hungry, thanks for that", createdAt: new Date("2026-08-16T16:10:00Z") },
    { customId: "c10", postId: "p6", userId: "u1", text: "You've got this! 💪", createdAt: new Date("2026-08-16T11:30:00Z") },
    { customId: "c11", postId: "p7", userId: "u6", text: "Recipe please!!", createdAt: new Date("2026-08-15T18:45:00Z") },
    { customId: "c12", postId: "p8", userId: "u3", text: "Following this project closely", createdAt: new Date("2026-08-15T13:20:00Z") }
  ],
  follows: [],
  notifications: [
    { customId: "n1", type: "like", userId: "u3", recipientId: "u1", postId: "p2", createdAt: new Date("2026-08-17T08:10:00Z") },
    { customId: "n2", type: "comment", userId: "u4", recipientId: "u1", postId: "p1", text: "Great shot!", createdAt: new Date("2026-08-17T07:45:00Z") },
    { customId: "n3", type: "follow", userId: "u7", recipientId: "u1", createdAt: new Date("2026-08-17T06:55:00Z") },
    { customId: "n4", type: "like", userId: "u6", recipientId: "u1", postId: "p1", createdAt: new Date("2026-08-17T06:30:00Z") },
    { customId: "n5", type: "comment", userId: "u9", recipientId: "u1", postId: "p2", text: "Love this direction", createdAt: new Date("2026-08-16T21:00:00Z") },
    { customId: "n6", type: "follow", userId: "u11", recipientId: "u1", createdAt: new Date("2026-08-16T14:12:00Z") },
    { customId: "n7", type: "like", userId: "u5", recipientId: "u1", postId: "p2", createdAt: new Date("2026-08-16T10:05:00Z") }
  ]
};

function formatUserObj(u) {
  if (!u) return null;
  return {
    id: u.customId || u.id || (u._id ? u._id.toString() : ""),
    username: u.username,
    name: u.name,
    profileImage: u.profileImage,
    bio: u.bio || "",
    website: u.website || "",
    followers: u.followers || 0,
    following: u.following || 0,
    verified: Boolean(u.verified),
    isCurrentUser: Boolean(u.isCurrentUser)
  };
}

module.exports = {
  // USERS
  async getUsers() {
    if (isDbConnected()) {
      const docs = await User.find({}).sort({ createdAt: 1 });
      return docs.map(formatUserObj);
    }
    return MEMORY.users.map(formatUserObj);
  },

  async getUser(id) {
    if (isDbConnected()) {
      let doc = await User.findOne({ customId: id });
      if (!doc && id.match(/^[0-9a-fA-F]{24}$/)) doc = await User.findById(id);
      return formatUserObj(doc);
    }
    const found = MEMORY.users.find((u) => u.customId === id || u.id === id);
    return formatUserObj(found);
  },

  async getCurrentUser(idOrToken) {
    if (idOrToken) {
      const user = await this.getUser(idOrToken);
      if (user) return user;
    }
    if (isDbConnected()) {
      let doc = await User.findOne({ isCurrentUser: true }) || await User.findOne({ customId: "u1" });
      return formatUserObj(doc);
    }
    const found = MEMORY.users.find((u) => u.isCurrentUser || u.customId === "u1");
    return formatUserObj(found);
  },

  async registerUser({ username, name, email, password }) {
    const cleanUsername = (username || "").trim().toLowerCase();
    const cleanEmail = (email || "").trim().toLowerCase();
    const customId = "u_" + Math.random().toString(36).slice(2, 9);

    if (isDbConnected()) {
      const existing = await User.findOne({
        $or: [{ username: cleanUsername }, { email: cleanEmail }]
      });
      if (existing) {
        throw new Error(existing.username === cleanUsername ? "Username is already taken" : "Email is already registered");
      }
      const newUser = await User.create({
        customId,
        username: cleanUsername,
        name: name.trim(),
        email: cleanEmail,
        password: password || "password123",
        profileImage: `https://i.pravatar.cc/300?img=${Math.floor(Math.random() * 70) + 1}`,
        bio: "Hey there! I am on Sastagram.",
        followers: 0,
        following: 0
      });
      return formatUserObj(newUser);
    }

    const existingMem = MEMORY.users.find(
      (u) => u.username.toLowerCase() === cleanUsername || (u.email && u.email.toLowerCase() === cleanEmail)
    );
    if (existingMem) {
      throw new Error("Username or Email is already registered");
    }

    const newMemUser = {
      customId,
      id: customId,
      username: cleanUsername,
      name: name.trim(),
      email: cleanEmail,
      password: password || "password123",
      profileImage: `https://i.pravatar.cc/300?img=${Math.floor(Math.random() * 70) + 1}`,
      bio: "Hey there! I am on Sastagram.",
      followers: 0,
      following: 0,
      verified: false,
      isCurrentUser: true
    };
    MEMORY.users.push(newMemUser);
    return formatUserObj(newMemUser);
  },

  async loginUser({ usernameOrEmail, password }) {
    const query = (usernameOrEmail || "").trim().toLowerCase();
    if (!query) throw new Error("Please enter your username or email");

    if (isDbConnected()) {
      const user = await User.findOne({
        $or: [{ username: query }, { email: query }]
      });
      if (!user) throw new Error("Account not found. Please check your username/email.");
      const matches = await user.matchPassword(password);
      if (!matches) {
        throw new Error("Invalid password. Please try again.");
      }
      return formatUserObj(user);
    }

    const userMem = MEMORY.users.find(
      (u) => u.username.toLowerCase() === query || (u.email && u.email.toLowerCase() === query)
    );
    if (!userMem) throw new Error("Account not found. Please check your username/email.");
    if ((userMem.password || "password123") !== password) {
      throw new Error("Invalid password. Please try again.");
    }
    return formatUserObj(userMem);
  },

  async searchUsers(query) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];
    if (isDbConnected()) {
      const regex = new RegExp(q, "i");
      const docs = await User.find({ $or: [{ username: regex }, { name: regex }] });
      return docs.map(formatUserObj);
    }
    return MEMORY.users
      .filter((u) => u.username.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))
      .map(formatUserObj);
  },

  // POSTS
  async getPosts(currentUserId = "u1") {
    if (isDbConnected()) {
      const docs = await Post.find({}).sort({ createdAt: -1 });
      return Promise.all(docs.map((d) => this.decoratePostDoc(d, currentUserId)));
    }
    const posts = MEMORY.posts.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return Promise.all(posts.map((p) => this.decoratePostMem(p, currentUserId)));
  },

  async getPostsByUser(userId, currentUserId = "u1") {
    if (isDbConnected()) {
      const docs = await Post.find({ userId }).sort({ createdAt: -1 });
      return Promise.all(docs.map((d) => this.decoratePostDoc(d, currentUserId)));
    }
    const posts = MEMORY.posts
      .filter((p) => p.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return Promise.all(posts.map((p) => this.decoratePostMem(p, currentUserId)));
  },

  async getPost(postId, currentUserId = "u1") {
    if (isDbConnected()) {
      let doc = await Post.findOne({ customId: postId });
      if (!doc && postId.match(/^[0-9a-fA-F]{24}$/)) doc = await Post.findById(postId);
      return doc ? this.decoratePostDoc(doc, currentUserId) : null;
    }
    const p = MEMORY.posts.find((item) => item.customId === postId || item.id === postId);
    return p ? this.decoratePostMem(p, currentUserId) : null;
  },

  async createPost({ image, caption, userId = "u1" }) {
    const customId = "p_" + Math.random().toString(36).slice(2, 9);
    const createdAt = new Date();

    if (isDbConnected()) {
      const doc = await Post.create({ customId, userId, image, caption, likes: 0, likedBy: [] });
      return this.decoratePostDoc(doc, userId);
    }

    const newPost = { customId, id: customId, userId, image, caption, likes: 0, likedBy: [], createdAt };
    MEMORY.posts.unshift(newPost);
    return this.decoratePostMem(newPost, userId);
  },

  async toggleLike(postId, currentUserId = "u1") {
    if (isDbConnected()) {
      let post = await Post.findOne({ customId: postId });
      if (!post && postId.match(/^[0-9a-fA-F]{24}$/)) post = await Post.findById(postId);
      if (!post) return null;

      const likedBy = post.likedBy || [];
      const idx = likedBy.indexOf(currentUserId);
      let liked = false;
      if (idx === -1) {
        likedBy.push(currentUserId);
        post.likes += 1;
        liked = true;
      } else {
        likedBy.splice(idx, 1);
        post.likes = Math.max(0, post.likes - 1);
        liked = false;
      }
      post.likedBy = likedBy;
      await post.save();
      return { liked, likes: post.likes };
    }

    const post = MEMORY.posts.find((p) => p.customId === postId || p.id === postId);
    if (!post) return null;
    if (!post.likedBy) post.likedBy = [];
    const idx = post.likedBy.indexOf(currentUserId);
    let liked = false;
    if (idx === -1) {
      post.likedBy.push(currentUserId);
      post.likes += 1;
      liked = true;
    } else {
      post.likedBy.splice(idx, 1);
      post.likes = Math.max(0, post.likes - 1);
      liked = false;
    }
    return { liked, likes: post.likes };
  },

  // COMMENTS
  async getComments(postId) {
    if (isDbConnected()) {
      const docs = await Comment.find({ postId }).sort({ createdAt: 1 });
      return Promise.all(docs.map((d) => this.decorateCommentDoc(d)));
    }
    const list = MEMORY.comments
      .filter((c) => c.postId === postId)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    return Promise.all(list.map((c) => this.decorateCommentMem(c)));
  },

  async addComment(postId, text, userId = "u1") {
    const customId = "c_" + Math.random().toString(36).slice(2, 9);
    const createdAt = new Date();

    if (isDbConnected()) {
      const doc = await Comment.create({ customId, postId, userId, text });
      return this.decorateCommentDoc(doc);
    }

    const item = { customId, id: customId, postId, userId, text, createdAt };
    MEMORY.comments.push(item);
    return this.decorateCommentMem(item);
  },

  // FOLLOW
  async toggleFollow(targetUserId, currentUserId = "u1") {
    if (isDbConnected()) {
      let targetUser = await User.findOne({ customId: targetUserId });
      if (!targetUser && targetUserId.match(/^[0-9a-fA-F]{24}$/)) targetUser = await User.findById(targetUserId);
      if (!targetUser) return null;

      let currentUser = await User.findOne({ customId: currentUserId });

      const existing = await Follow.findOne({ followerId: currentUserId, followingId: targetUserId });
      let following = false;

      if (existing) {
        await Follow.deleteOne({ _id: existing._id });
        targetUser.followers = Math.max(0, (targetUser.followers || 0) - 1);
        if (currentUser) currentUser.following = Math.max(0, (currentUser.following || 0) - 1);
        following = false;
      } else {
        await Follow.create({ followerId: currentUserId, followingId: targetUserId });
        targetUser.followers = (targetUser.followers || 0) + 1;
        if (currentUser) currentUser.following = (currentUser.following || 0) + 1;
        following = true;
      }

      await targetUser.save();
      if (currentUser) await currentUser.save();
      return { following, followers: targetUser.followers };
    }

    const targetUser = MEMORY.users.find((u) => u.customId === targetUserId || u.id === targetUserId);
    if (!targetUser) return null;
    const currentUser = MEMORY.users.find((u) => u.customId === currentUserId || u.id === currentUserId);

    const idx = MEMORY.follows.findIndex((f) => f.followerId === currentUserId && f.followingId === targetUserId);
    let following = false;

    if (idx !== -1) {
      MEMORY.follows.splice(idx, 1);
      targetUser.followers = Math.max(0, targetUser.followers - 1);
      if (currentUser) currentUser.following = Math.max(0, currentUser.following - 1);
      following = false;
    } else {
      MEMORY.follows.push({ followerId: currentUserId, followingId: targetUserId });
      targetUser.followers += 1;
      if (currentUser) currentUser.following += 1;
      following = true;
    }

    return { following, followers: targetUser.followers };
  },

  async isFollowing(targetUserId, currentUserId = "u1") {
    if (isDbConnected()) {
      const doc = await Follow.findOne({ followerId: currentUserId, followingId: targetUserId });
      return Boolean(doc);
    }
    return MEMORY.follows.some((f) => f.followerId === currentUserId && f.followingId === targetUserId);
  },

  async getFollowingList(currentUserId = "u1") {
    if (isDbConnected()) {
      const follows = await Follow.find({ followerId: currentUserId });
      return follows.map((f) => f.followingId);
    }
    return MEMORY.follows.filter((f) => f.followerId === currentUserId).map((f) => f.followingId);
  },

  // NOTIFICATIONS
  async getNotifications(currentUserId = "u1") {
    if (isDbConnected()) {
      const docs = await Notification.find({ recipientId: currentUserId }).sort({ createdAt: -1 });
      return Promise.all(
        docs.map(async (d) => {
          const u = await this.getUser(d.userId);
          return {
            id: d.customId || d._id.toString(),
            type: d.type,
            userId: d.userId,
            postId: d.postId,
            text: d.text,
            createdAt: d.createdAt,
            user: u,
            timeAgo: timeAgo(d.createdAt)
          };
        })
      );
    }

    const list = MEMORY.notifications
      .filter((n) => n.recipientId === currentUserId || !n.recipientId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return Promise.all(
      list.map(async (n) => {
        const u = await this.getUser(n.userId);
        return {
          id: n.customId || n.id,
          type: n.type,
          userId: n.userId,
          postId: n.postId,
          text: n.text,
          createdAt: n.createdAt,
          user: u,
          timeAgo: timeAgo(n.createdAt)
        };
      })
    );
  },

  // Helpers
  async decoratePostDoc(doc, currentUserId) {
    const post = doc.toObject ? doc.toObject() : doc;
    const postId = post.customId || post._id.toString();
    const user = await this.getUser(post.userId);
    const commentCount = await Comment.countDocuments({ postId });
    const liked = (post.likedBy || []).includes(currentUserId);

    return {
      id: postId,
      userId: post.userId,
      image: post.image,
      caption: post.caption || "",
      likes: post.likes || 0,
      createdAt: post.createdAt,
      user,
      timeAgo: timeAgo(post.createdAt),
      liked,
      commentCount
    };
  },

  async decoratePostMem(post, currentUserId) {
    const postId = post.customId || post.id;
    const user = await this.getUser(post.userId);
    const commentCount = MEMORY.comments.filter((c) => c.postId === postId).length;
    const liked = (post.likedBy || []).includes(currentUserId);

    return {
      id: postId,
      userId: post.userId,
      image: post.image,
      caption: post.caption || "",
      likes: post.likes || 0,
      createdAt: post.createdAt,
      user,
      timeAgo: timeAgo(post.createdAt),
      liked,
      commentCount
    };
  },

  async decorateCommentDoc(doc) {
    const comment = doc.toObject ? doc.toObject() : doc;
    const user = await this.getUser(comment.userId);
    return {
      id: comment.customId || comment._id.toString(),
      postId: comment.postId,
      userId: comment.userId,
      text: comment.text,
      createdAt: comment.createdAt,
      user,
      timeAgo: timeAgo(comment.createdAt)
    };
  },

  async decorateCommentMem(comment) {
    const user = await this.getUser(comment.userId);
    return {
      id: comment.customId || comment.id,
      postId: comment.postId,
      userId: comment.userId,
      text: comment.text,
      createdAt: comment.createdAt,
      user,
      timeAgo: timeAgo(comment.createdAt)
    };
  }
};
