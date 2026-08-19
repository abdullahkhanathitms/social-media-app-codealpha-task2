const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    customId: { type: String, unique: true, index: true },
    postId: { type: String, required: true, ref: "Post" },
    userId: { type: String, required: true, ref: "User" },
    text: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Comment", commentSchema);
