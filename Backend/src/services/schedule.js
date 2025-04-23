const { clubProvider, scheduleProvider, reservationProvider } = require("../providers");


const createSchedule = async (userId, schedules) => {
    const userClub = await clubProvider.findUserClub(userId);
    if (!userClub) {
        throw { status: 400, message: "The user does not have an associated club" };
    }
    
    if (!Array.isArray(schedules) || schedules.length === 0) {
        throw {
            status: 400,
            message: "Empty data: schedules"
        };
    }

    //validar que no se creen schedules en los mismo horarios
    const scheduleExist = await scheduleProvider.findSchedule(userClub.id);

    //convertimos en strings para comparar fácil
    const existingSet = new Set(
        scheduleExist.map(s => `${s.slot_start}-${s.slot_end}`)
    );

    //verificamos si alguno de los nuevos ya existe
    for (const s of schedules) {
        const key = `${s.slot_start}-${s.slot_end}`;
        if (existingSet.has(key)) {
            throw {
                status: 400,
                message: `duplicate schedule: ${s.slot_start} - ${s.slot_end}`
            };
        }
    }
    
    const schedulesToInsert = schedules.map(schedule => ({
        slot_start: schedule.slot_start,
        slot_end: schedule.slot_end,
        club_id: userClub.id
    }));

    //create schedules
    return await scheduleProvider.create(schedulesToInsert);

};

const findSchedules = async (userId) => {
    const userClub = await clubProvider.findUserClub(userId);
    if (!userClub) {
        throw { status: 400, message: "The user does not have an associated club" };
    }
    return await scheduleProvider.findSchedule(userClub.id);
};

const updateSchedule = async (userId, scheduleId, scheduleData) => {
    const userSchedules = await findSchedules(userId);
    if (userSchedules.length === 0) {
        throw { status: 400, message: "The user does not have schedules" };
    }

    //schedule exist?
    const scheduleExist = await scheduleProvider.getOneSchedule(scheduleId);
    if (!scheduleExist) {
        throw { status: 400, message: "The user does not have schedule" };
    }
    return await scheduleProvider.update(scheduleId,scheduleData);
};

const deleteSchedule = async (userId, scheduleId) => {
    const userSchedules = await findSchedules(userId);
    if (userSchedules.length === 0) {
        throw { status: 400, message: "The user does not have schedules" };
    }

    //schedule exist?
    const scheduleExist = await scheduleProvider.getOneSchedule(scheduleId);
    if (!scheduleExist) {
        throw { status: 400, message: "The user does not have schedule" };
    }

    //delete reservation?
    const reservationExist = await reservationProvider.findReservationBySchedule(scheduleId);
    if (reservationExist > 0) {
        await reservationProvider.deleteReservationBySchedule(scheduleId);
    }

    return await scheduleProvider.deleteScheduleById(scheduleId);
};

module.exports = {createSchedule, findSchedules, updateSchedule, deleteSchedule};