const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Role = require("./role");
const Club = require("./club");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    firstname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Role,
        key: "id",
      },
    },
  },
  {
    timestamps: false,
  }
);

//relation
// User.hasOne(Club, { foreignKey: "user_id", onDelete: "CASCADE" });
// User.belongsTo(Role, { foreignKey: "role_id", onDelete: "CASCADE" });

module.exports = User;
