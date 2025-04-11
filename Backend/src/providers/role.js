const Role = require("../models/role");

const findOneRole = async (roleName) => {
  const role = await Role.findOne({ where: { name: roleName } });
  return role;
};

module.exports = { findOneRole };
