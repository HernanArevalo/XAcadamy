const { clubProvider } = require("../providers");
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

const listReservationManager = async (court_id, day, userId ) => {
    //user club?
    const userClub = await clubProvider.findUserClub(userId);
    if (!userClub) {
      throw { status: 400, message: "the user does not have a club" };
    }
    //reservation club?
    const reservationClub = await provider.findReservationByClubManager(userClub.id);
    if (reservationClub.length === 0) {
      throw { status: 400, message: "the user does not have a reservations" };
    }

    let filtered = reservationClub;
    
    if (court_id) {
      filtered = filtered.filter(r => r.court_id === parseInt(court_id));
    }

    if (day) {
      filtered = filtered.filter(r => {
        return r.day === day;
      });
    }

    return filtered;
  

};

module.exports = { createReservation, deleteReservation, listReservationManager };