const clubs = require('./clubs.routes.js');
const courts = require('./courts.routes.js');
const reservations = require('./reservations.routes.js');
const sessions = require('./sessions.routes.js');
const schedules = require('./schedule.routes.js')


module.exports= {clubs,courts,reservations,sessions, schedules};