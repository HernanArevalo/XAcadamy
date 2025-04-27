const { Sequelize } = require("sequelize");
// sequelize = require("../database");

const User = require("./user");
const Role = require("./role");
const Club = require("./club");
const Court = require("./court");
const Schedule = require("./schedule");
const Reservation = require("./reservation");
const Opponents = require('./opponents.model.js');
 
// Definir relaciones después de importar todo
Role.hasMany(User, { foreignKey: "role_id" });
User.belongsTo(Role, { foreignKey: "role_id" });

User.hasOne(Club, { foreignKey: "user_id" });
Club.belongsTo(User, { foreignKey: "user_id" });

Club.hasMany(Court, { foreignKey: "club_id" });
Court.belongsTo(Club, { foreignKey: "club_id" });

Club.hasMany(Schedule, { foreignKey: "club_id" });
Schedule.belongsTo(Club, { foreignKey: "club_id" });

Reservation.belongsTo(User, { foreignKey: "user_id", onDelete: "CASCADE" });
Reservation.belongsTo(Court, { foreignKey: "court_id", onDelete: "CASCADE" });
Reservation.belongsTo(Club, { foreignKey: "club_id", onDelete: "CASCADE" });
Reservation.belongsTo(Schedule, { foreignKey: "schedule_id" });

module.exports = {
  
  User,
  Role,
  Club,
  Court,
  Schedule,
  Reservation,
  Opponents
};
