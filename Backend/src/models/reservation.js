// models/Reservation.js
const { DataTypes } = require("sequelize");
const sequelize = require("../database");
const User = require("./user");
const Court = require("./court");
const Club = require("./club");
const Schedule = require("./schedule");

const Reservation = sequelize.define(
  "Reservation",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    day: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    schedule_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    court_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    club_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    opponent_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  { tableName: "Reservations", timestamps: false }
);

// Reservation.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });
// Reservation.belongsTo(Court, { foreignKey: "court_id", onDelete: "CASCADE" });

module.exports = Reservation;
