const clubs = require('./clubs.routes.js');
const courts = require('./courts.routes.js');
const reservations = require('./reservations.routes.js');
const sessions = require('./sessions.routes.js');
const schedules = require('./schedule.routes.js')
const games = require('./games.routes.js');



module.exports= {reservations,sessions,clubs,courts,games, schedules};

