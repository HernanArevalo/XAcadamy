const provider = require("../providers/reservation.provider");

const createReservation = async (data) => {
  return await provider.createReservation(data);
};

const deleteReservation = async (reservationId) => {
  //reservation exist?
  const reservationExist = await provider.findReservationById(reservationId);
  if (!reservationExist) {
    throw { status: 400, message: "the user does not have a reservation" };
  }

  await provider.deleteReservationById(reservationId);
};

module.exports = { createReservation, deleteReservation };