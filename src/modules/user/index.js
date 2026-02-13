const router = require("express").Router();
const controller = require("./user.controller");

router.post("/signup", controller.signup);
router.put("/:id",controller.upsert);
router.get("/by-email",controller.getByEmail);
router.get("/:id", controller.getById);

module.exports = router;
