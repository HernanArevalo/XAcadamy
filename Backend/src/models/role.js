const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./user");

const Role = sequelize.define(
  "Role",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
  }
);

// Role.hasMany(User, { foreignKey: "role_id", onDelete: "CASCADE" });

module.exports = Role;
