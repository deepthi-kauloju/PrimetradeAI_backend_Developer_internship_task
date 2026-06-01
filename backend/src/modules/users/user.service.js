const User = require("./user.model");

async function listUsers() {
  return User.find().select("-password").sort({ createdAt: -1 });
}

module.exports = { listUsers };
