const {Reservation, User, Schedule, Court} = require("../models");

const createReservation = async (data) => {
  const newElement = await Reservation.create(data) 
  return newElement;
};

const findReservationByClub = async (clubId) => {
  const reservations = await Reservation.findAll({where: {club_id: clubId}});
  return reservations;
};
const findReservationByClubManager = async (clubId) => {
  const reservations = await Reservation.findAll({
    where: { club_id: clubId },
    include: [
      {
        model: Court
      },
      {
        model: User,
        attributes: ["id", "firstname", "lastname", "email", "phone"]
      },
      {
        model: Schedule,
      }
    ]
  });
  return reservations;
};
const findReservationByCourt = async (courtId) => {
  const reservations = await Reservation.findAll({where: {court_id: courtId}});
  return reservations;
}

const findReservationBySchedule = async (scheduleId) => {
  const reservations = await Reservation.findAll({where:{schedule_id: scheduleId}});
  return reservations
};

const deleteReservation = async (clubId) => {
  await Reservation.destroy({where: {club_id: clubId}});
};

const deleteReservationByCourt = async (courtId) => {
  await Reservation.destroy({where: {court_id: courtId}});
};

const deleteReservationBySchedule = async (scheduleId) => {
  await Reservation.destroy({where: {schedule_id: scheduleId}});
};

const deleteReservationById = async (reservationId) => {
  await Reservation.destroy({where: {id: reservationId}});
};

const findReservationById = async (reservationId) => {
  const reservation = await Reservation.findOne({where: {id: reservationId}});
  return reservation;
};



module.exports = { 
  createReservation, 
  deleteReservation, 
  findReservationByClub, 
  findReservationByCourt, 
  deleteReservationByCourt, 
  deleteReservationBySchedule, 
  findReservationBySchedule, 
  deleteReservationById, 
  findReservationById,
  findReservationByClubManager
};