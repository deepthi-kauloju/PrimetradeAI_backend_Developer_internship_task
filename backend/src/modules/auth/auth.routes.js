const router = require("express").Router();
const validate = require("../../common/middleware/validate.middleware");
const controller = require("./auth.controller");
const { registerSchema, loginSchema } = require("./auth.validation");

router.post("/register", validate(registerSchema), controller.register);
router.post("/login", validate(loginSchema), controller.login);

module.exports = router;
