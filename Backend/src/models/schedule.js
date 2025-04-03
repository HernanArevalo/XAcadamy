const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Club = require("./club");

const Schedule = sequelize.define(
  "Schedule",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    slot_start: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    slot_end: {
      type: DataTypes.DATE,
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
// Schedule.belongsTo(Club, { foreignKey: "club_id" });

module.exports = Schedule;
