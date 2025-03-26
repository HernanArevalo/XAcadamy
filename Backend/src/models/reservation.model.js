const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Court = require("../models/court.model");

const Reservation = sequelize.define(
  "Reservation",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    Court_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Court,
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
  },
  {
    timestamps: false,
  }
);

Reservation.belongsTo(Court, {
  foreignKey: "Court_id",
  as: "court",
});

module.exports = Reservation;
