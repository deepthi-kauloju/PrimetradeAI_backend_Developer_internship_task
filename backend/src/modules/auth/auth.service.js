const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../../config/env");
const AppError = require("../../common/errors/AppError");
const User = require("../users/user.model");

function createToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

async function register(input) {
  const existingUser = await User.findOne({ email: input.email });
  if (existingUser) throw new AppError("Email is already registered", 409);

  const password = await bcrypt.hash(input.password, 12);
  const user = await User.create({ ...input, password });
  return { token: createToken(user), user: publicUser(user) };
}

async function login(input) {
  const user = await User.findOne({ email: input.email }).select("+password");
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new AppError("Invalid email or password", 401);
  }

  return { token: createToken(user), user: publicUser(user) };
}

module.exports = { register, login };
