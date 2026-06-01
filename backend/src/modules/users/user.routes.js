const router = require("express").Router();
const { authenticate, authorize } = require("../../common/middleware/auth.middleware");
const controller = require("./user.controller");

router.get("/", authenticate, authorize("admin"), controller.listUsers);

module.exports = router;
