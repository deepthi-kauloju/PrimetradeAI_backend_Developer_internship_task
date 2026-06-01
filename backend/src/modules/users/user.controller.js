const userService = require("./user.service");

async function listUsers(req, res, next) {
  try {
    const users = await userService.listUsers();
    res.json({ success: true, data: users });
  } catch (error) {
    next(error);
  }
}

module.exports = { listUsers };
