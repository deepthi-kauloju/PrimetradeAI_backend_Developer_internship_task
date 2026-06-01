const AppError = require("../../common/errors/AppError");
const Task = require("./task.model");

function accessibleTasks(user) {
  return user.role === "admin" ? {} : { owner: user.id };
}

async function listTasks(user) {
  return Task.find(accessibleTasks(user)).populate("owner", "name email").sort({ createdAt: -1 });
}

async function getTask(id, user) {
  const task = await Task.findOne({ _id: id, ...accessibleTasks(user) }).populate("owner", "name email");
  if (!task) throw new AppError("Task not found", 404);
  return task;
}

async function createTask(input, user) {
  const task = await Task.create({ ...input, owner: user.id });
  return task.populate("owner", "name email");
}

async function updateTask(id, input, user) {
  const task = await Task.findOneAndUpdate({ _id: id, ...accessibleTasks(user) }, input, {
    new: true,
    runValidators: true
  }).populate("owner", "name email");
  if (!task) throw new AppError("Task not found", 404);
  return task;
}

async function deleteTask(id, user) {
  const task = await Task.findOneAndDelete({ _id: id, ...accessibleTasks(user) });
  if (!task) throw new AppError("Task not found", 404);
}

module.exports = { listTasks, getTask, createTask, updateTask, deleteTask };
