const store = require("../services/store");

exports.toggleFollow = async (req, res) => {
  try {
    const { id: targetUserId } = req.params;
    const currentUserId = req.body.currentUserId || "u1";
    if (targetUserId === currentUserId) {
      return res.status(400).json({ message: "Cannot follow yourself" });
    }
    const result = await store.toggleFollow(targetUserId, currentUserId);
    if (!result) return res.status(404).json({ message: "User not found" });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFollowStatus = async (req, res) => {
  try {
    const { id: targetUserId } = req.params;
    const currentUserId = req.query.currentUserId || "u1";
    const following = await store.isFollowing(targetUserId, currentUserId);
    res.json({ following });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFollowingList = async (req, res) => {
  try {
    const currentUserId = req.query.currentUserId || "u1";
    const followingIds = await store.getFollowingList(currentUserId);
    res.json(followingIds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
