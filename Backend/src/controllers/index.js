const clubs = require("./clubs.controller.js");
const courts = require("./courts.controller.js");
const games = require("./games.controller.js");
const payments = require("./payments.controller.js");
const reservations = require("./reservations.controller.js");
const schedules = require("./schedule.controller.js");
const sessions = require("./sessions.controller.js");

module.exports = { 
  clubs, 
  courts, 
  games, 
  payments,
  reservations, 
  schedules,
  sessions,
};
