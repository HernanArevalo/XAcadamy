const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define(
  "User",
  {
    usr_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    usr_firstname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    usr_lastname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    usr_email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: false,
  }
);

module.exports = User;
