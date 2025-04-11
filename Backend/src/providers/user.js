const User = require("../models/user");

const create = async (user, roleId) => {
  const newUser = await User.create({
    firstname: user.firstname,
    lastname: user.lastname,
    email: user.email,
    password: user.password,
    phone: user.phone,
    role_id: roleId,
  });
  return newUser;
};

const findUserByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });
  return user;
};

module.exports = { create, findUserByEmail };
