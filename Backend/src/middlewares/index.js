const isAuthenticated = require('./isAuthenticated.js');
const {sessionNew} = require('./validators/session.schema.js');
const {reservationCreate} = require('./validators/reservation.schema.js');
const {gameUpdate} = require('./validators/games.schema.js');
const {courtNew}  =require('./validators/court.schema.js')
const { newClub } = require('./validators/club.schema.js');
const { newUser } = require('./validators/registerUser.schema.js');

//console.log("typeof:",typeof(validator),Object.keys(validator));
module.exports= {isAuthenticated, validator:{sessionNew,reservationCreate,courtNew,gameUpdate, newClub, newUser}};
