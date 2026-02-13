const router = require("express").Router();
const controller = require("./comment.controller");

router.post("/", controller.bulk);
router.patch("/:commentId", controller.update);
router.post("/findOrCreate", controller.findOrCreate);
router.get("/search", controller.search);
router.get("/newest/:postId", controller.newest);
router.get("/details/:id", controller.details);

module.exports = router;
