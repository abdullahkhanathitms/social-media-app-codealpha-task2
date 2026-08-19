const store = require("../services/store");

exports.getPosts = async (req, res) => {
  try {
    const currentUserId = req.query.currentUserId || "u1";
    const posts = await store.getPosts(currentUserId);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPostsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.query.currentUserId || "u1";
    const posts = await store.getPostsByUser(userId, currentUserId);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.query.currentUserId || "u1";
    const post = await store.getPost(id, currentUserId);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const { image, caption, userId } = req.body;
    if (!image) return res.status(400).json({ message: "Image is required" });
    const post = await store.createPost({ image, caption, userId });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleLike = async (req, res) => {
  try {
    const { id } = req.params;
    const currentUserId = req.body.currentUserId || "u1";
    const result = await store.toggleLike(id, currentUserId);
    if (!result) return res.status(404).json({ message: "Post not found" });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
