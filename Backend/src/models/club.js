const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const User = require("./user");
const Court = require("./court");
const Schedule = require("./schedule");

const Club = sequelize.define(
  "Club",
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
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
    },
  },
  {
    timestamps: false,
  }
);
//relation
// Club.hasMany(Court, { foreignKey: "club_id", onDelete: "CASCADE" });
// Club.hasMany(Schedule, { foreignKey: "club_id", onDelete: "CASCADE" });
// Club.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });

module.exports = Club;
