require("dotenv").config();
const sequelize = require("../config/database");

//agregar las tablas
const Court = require("../models/court.model");
const Reservation = require("../models/reservation.model");

//sincronizar tabla en Neon
async function syncDB() {
  try {
    await sequelize.sync({ force: false });
    console.log("Tables created successfully in Neon");
  } catch (error) {
    console.error("Error synchronizing tables: ", error);
  } finally {
    await sequelize.close();
  }
}

syncDB();
