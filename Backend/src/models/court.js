const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Reservation = require("../models/reservation");
const Club = require("./club");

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
    club_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Club,
        key: "id",
      },
    },
  },
  {
    timestamps: false,
  }
);

//relations
// Court.belongsTo(Club, { foreignKey: "club_id", onDelete: "CASCADE" });

module.exports = Court;
