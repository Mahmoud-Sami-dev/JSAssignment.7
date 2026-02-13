const router = require('express').Router();
const controller = require("./post.controller");

router.post("/", controller.createPost);
router.delete("/:postId", controller.deletePost);
router.get("/details", controller.getDetails);
router.get("/comment-count", controller.getCommentCount);


module.exports = router;