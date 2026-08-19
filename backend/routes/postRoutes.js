const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");

router.get("/", postController.getPosts);
router.post("/", postController.createPost);
router.get("/user/:userId", postController.getPostsByUser);
router.get("/:id", postController.getPostById);
router.post("/:id/like", postController.toggleLike);

module.exports = router;
