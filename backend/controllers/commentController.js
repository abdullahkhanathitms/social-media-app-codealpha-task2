const store = require("../services/store");

exports.getComments = async (req, res) => {
  try {
    const { id } = req.params; // postId
    const comments = await store.getComments(id);
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addComment = async (req, res) => {
  try {
    const { id } = req.params; // postId
    const { text, userId } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }
    const comment = await store.addComment(id, text.trim(), userId || "u1");
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
