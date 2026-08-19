const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const followController = require("../controllers/followController");

router.get("/", userController.getUsers);
router.post("/register", userController.register);
router.post("/login", userController.login);
router.post("/logout", userController.logout);
router.get("/me", userController.getCurrentUser);
router.get("/me/following", followController.getFollowingList);
router.get("/search", userController.searchUsers);
router.get("/:id", userController.getUserById);

module.exports = router;
