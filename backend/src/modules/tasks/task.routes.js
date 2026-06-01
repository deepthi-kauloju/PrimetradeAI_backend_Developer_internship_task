const router = require("express").Router();
const { authenticate } = require("../../common/middleware/auth.middleware");
const validate = require("../../common/middleware/validate.middleware");
const controller = require("./task.controller");
const { createTaskSchema, updateTaskSchema, taskIdSchema } = require("./task.validation");

router.use(authenticate);
router.get("/", controller.listTasks);
router.get("/:id", validate(taskIdSchema), controller.getTask);
router.post("/", validate(createTaskSchema), controller.createTask);
router.patch("/:id", validate(updateTaskSchema), controller.updateTask);
router.delete("/:id", validate(taskIdSchema), controller.deleteTask);

module.exports = router;
