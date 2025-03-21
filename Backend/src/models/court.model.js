const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Court = sequelize.define(
  "Court",
  {
    court_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    court_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    court_price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    timestamps: false,
  }
);

module.exports = Court;
