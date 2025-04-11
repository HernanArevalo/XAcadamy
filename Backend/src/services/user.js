const userProvider = require("../providers/user");
const argon2 = require("argon2");
const roleProvider = require("../providers/role");

const createUser = async (user) => {
  //find user by email
  const userExist = await userProvider.findUserByEmail(user.email);
  if (userExist) {
    throw { status: 400, message: "User already exists" };
  }

  //hash pasword
  user.password = await argon2.hash(user.password);

  //find role player exist?
  const role = await roleProvider.findOneRole("player");

  if (!role) {
    throw { status: 400, message: "role not found" };
  }

  return await userProvider.create(user, role.id);
};

module.exports = { createUser };
