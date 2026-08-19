const express = require("express");
const router = express.Router({ mergeParams: true });
const followController = require("../controllers/followController");

router.get("/", followController.getFollowStatus);
router.post("/", followController.toggleFollow);

module.exports = router;
