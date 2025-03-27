const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Reservation = require("../models/reservation");

const Court = sequelize.define(
  "Court",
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
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    timestamps: false,
  }
);

Court.associate = (models) => {
  Court.hasMany(models.Reservation, {
    foreignKey: "court_id",
    as: "Reservation",
  });
};

module.exports = Court;
