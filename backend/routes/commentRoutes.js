const express = require("express");
const router = express.Router({ mergeParams: true });
const commentController = require("../controllers/commentController");

router.get("/", commentController.getComments);
router.post("/", commentController.addComment);

module.exports = router;
