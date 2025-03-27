const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Court = require("../models/court");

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
    court_id: {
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

Reservation.associate = (models) => {
  Reservation.belongsTo(models.Court, {
    foreignKey: "court_id",
    as: "Court",
  });
};

module.exports = Reservation;
