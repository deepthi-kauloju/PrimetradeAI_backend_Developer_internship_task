const taskService = require("./task.service");

async function listTasks(req, res, next) {
  try {
    res.json({ success: true, data: await taskService.listTasks(req.user) });
  } catch (error) {
    next(error);
  }
}

async function getTask(req, res, next) {
  try {
    res.json({ success: true, data: await taskService.getTask(req.params.id, req.user) });
  } catch (error) {
    next(error);
  }
}

async function createTask(req, res, next) {
  try {
    const task = await taskService.createTask(req.body, req.user);
    res.status(201).json({ success: true, message: "Task created", data: task });
  } catch (error) {
    next(error);
  }
}

async function updateTask(req, res, next) {
  try {
    const task = await taskService.updateTask(req.params.id, req.body, req.user);
    res.json({ success: true, message: "Task updated", data: task });
  } catch (error) {
    next(error);
  }
}

async function deleteTask(req, res, next) {
  try {
    await taskService.deleteTask(req.params.id, req.user);
    res.json({ success: true, message: "Task deleted" });
  } catch (error) {
    next(error);
  }
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
