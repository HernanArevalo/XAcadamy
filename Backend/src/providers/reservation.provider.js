const {Reservation} = require("../models");

const createReservation = async (data) => {
  const newElement = await Reservation.create(data) 
  return newElement;
};

const findReservationByClub = async (clubId) => {
  const reservations = await Reservation.findAll({where: {club_id: clubId}});
  return reservations;
};

const deleteReservation = async (clubId) => {
  await Reservation.destroy({where: {club_id: clubId}});
};


module.exports = { createReservation, deleteReservation, findReservationByClub};