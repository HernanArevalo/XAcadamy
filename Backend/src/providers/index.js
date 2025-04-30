const clubProvider = require("./club");
const courtProvider = require("./court");
const paymentProvider = require("./payment.provider");
const reservationProvider = require("./reservation.provider");
const roleProvider = require("./role");
const scheduleProvider = require("./schedule");
const userProvider = require("./user");

module.exports = {
  clubProvider, 
  courtProvider, 
  paymentProvider, 
  reservationProvider, 
  roleProvider, 
  scheduleProvider,
  userProvider
}