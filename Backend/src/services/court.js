
const { clubProvider, scheduleProvider, reservationProvider } = require("../providers");
const courtProvider = require("../providers/court");

const createNewCourt = async (userId, court) => {
  
  //user club?
  const userClub = await clubProvider.findUserClub(userId);
  if (!userClub) {
    throw { status: 400, message: "the user does not have a club" };
  }

  //court exist?
  const courtExist = await courtProvider.findCourtByName(court.name);
  if (courtExist) {
    throw { status: 400, message: "Court already exists" };
  }

  //createCourt
  court.club_id = userClub.id;
  
  return await courtProvider.create(court);
};

const findCourts = async (userId) => {
  //user club?
  const userClub = await clubProvider.findUserClub(userId);
  if (!userClub) {
    throw { status: 400, message: "the user does not have a club" };
  }
  //user courts?
  const clubCourts = await courtProvider.findAllCourtClub(userClub.id)
  if (clubCourts.length === 0) {
    throw { status: 400, message: "the user does not have a court" };
  }

  return clubCourts;
};

const updateCourt = async (userId, courtid ,courtUpdate) => {
    //validar que el usuario tenga club y canchas (funcion de arriba)
    await findCourts(userId);

    //court exist?
    const court = await courtProvider.getOneCourt(courtid);
    if (!court) {
      throw { status: 400, message: "the user does not have a court" };
    }


    return await courtProvider.update(courtid, courtUpdate);

};

const deleteCourt = async (userId, courtId) => {
    //validar que el usuario tenga club (funcion de arriba)
    await findCourts(userId);

    const court = await courtProvider.getOneCourt(courtId);
    if (!court) {
      throw { status: 400, message: "the user does not have a court" };
    }

    //delete reservation?
    const reservations = await reservationProvider.findReservationByCourt(courtId);
    if (reservations.length > 0) {
      await reservationProvider.deleteReservationByCourt(courtId);
    }
    
    return await courtProvider.deleteCourtById(courtId);
};

module.exports = { createNewCourt, findCourts, updateCourt, deleteCourt };
