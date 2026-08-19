const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    customId: { type: String, unique: true, index: true },
    type: { type: String, enum: ["like", "comment", "follow"], required: true },
    userId: { type: String, required: true, ref: "User" }, // actor/sender
    recipientId: { type: String, default: "u1" },
    postId: { type: String, ref: "Post" },
    text: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
