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

    //validacion dos horarios se pisan
      const isOverlapping = (startA, endA, startB, endB) => {
        return (startA < endB) && (startB < endA);
    };

    for (const newSchedule of schedules) {
        const newStart = newSchedule.slot_start;
        const newEnd = newSchedule.slot_end;

        for (const existing of scheduleExist) {
            const existStart = existing.slot_start;
            const existEnd = existing.slot_end;

            if (isOverlapping(newStart, newEnd, existStart, existEnd)) {
                throw {
                    status: 400,
                    message: `Conflicting schedule: ${newStart} - ${newEnd} overlaps with existing ${existStart} - ${existEnd}`
                };
            }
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