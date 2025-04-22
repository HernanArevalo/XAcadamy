const {clubProvider, userProvider, scheduleProvider, courtProvider, reservationProvider} = require("../providers")

const createClub = async(user,newClub) => {
    
    //User es manager?
    const userExist = await userProvider.findUserRoleByEmail(user.username);

    
    if (userExist.Role.name == "player") {
        throw { status: 403, message: "Forbidden" };
    }
    //User manager tiene un club?
    const userClub = await clubProvider.findUserClub(userExist.id);
    if (userClub) {
        throw { status: 400, message: "the user already has an associated club" };
    }

    //asignar user_id al club
    newClub.user_id = userExist.id;
    
    return await clubProvider.create(newClub);
}

const getOneClub = async (userId) => {
    const userClub = await clubProvider.findUserClub(userId);
    if (!userClub) {
        throw { status: 404, message: "the user does not have a club" };
    }

    return userClub;
};

const updateClub = async (userId, clubUpdate) => {
    //validar que el usuario tenga club (funcion de arriba)
    const userClub = await getOneClub(userId);

    return await clubProvider.update(userClub.id, clubUpdate);

};

const deleteClub = async (userId) => {
    //validar que el usuario tenga club (funcion de arriba)
    const userClub = await getOneClub(userId);

    //delete schedule?
    const clubSchedule = await scheduleProvider.findSchedule(userClub.id);
    if (clubSchedule.length > 0) {
        await scheduleProvider.deleteSchedule(userClub.id);
    }

    //delete curts?
    const clubCourt = await courtProvider.findAllCourtClub(userClub.id);
    if (clubCourt.length > 0) {
        await courtProvider.deleteCourts(userClub.id);
    }
    //delete reservation?
    const reservations = await reservationProvider.findReservationByClub(userClub.id);
    if (reservations.length > 0) {
        await reservationProvider.deleteReservation(userClub.id);
    }

    //delete Club
    await clubProvider.deleteClub(userClub.id);
};

module.exports = {createClub, getOneClub, updateClub, deleteClub};