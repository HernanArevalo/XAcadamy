const clubs = require('./clubs.routes.js');
const courts = require('./courts.routes.js');
const games = require('./games.routes.js');
const payments = require('./payments.routes.js');
const reservations = require('./reservations.routes.js');
const schedules = require('./schedule.routes.js')
const sessions = require('./sessions.routes.js');



module.exports= {
  clubs,
  courts,
  games,
  payments,
  reservations,
  schedules,
  sessions
};
  

