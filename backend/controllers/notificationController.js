const store = require("../services/store");

exports.getNotifications = async (req, res) => {
  try {
    const currentUserId = req.query.currentUserId || "u1";
    const notifications = await store.getNotifications(currentUserId);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
