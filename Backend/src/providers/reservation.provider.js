const {Reservation} = require("../models");

const createReservation = async (data) => {
  const newElement = await Reservation.create(data) 
  return newElement;
};

const findReservationByClub = async (clubId) => {
  const reservations = await Reservation.findAll({where: {club_id: clubId}});
  return reservations;
};

const findReservationByCourt = async (courtId) => {
  const reservations = await Reservation.findAll({where: {court_id: courtId}});
  return reservations;
}

const deleteReservation = async (clubId) => {
  await Reservation.destroy({where: {club_id: clubId}});
};

const deleteReservationByCourt = async (courtId) => {
  await Reservation.destroy({where: {court_id: courtId}});
};


module.exports = { createReservation, deleteReservation, findReservationByClub, findReservationByCourt, deleteReservationByCourt};