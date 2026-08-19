const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    customId: { type: String, unique: true, index: true }, // e.g. 'p1', 'p2'
    userId: { type: String, required: true, ref: "User" },
    image: { type: String, required: true },
    caption: { type: String, default: "" },
    likes: { type: Number, default: 0 },
    likedBy: [{ type: String }], // user ids (customId or _id) who liked this post
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
