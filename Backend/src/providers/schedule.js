const {Schedule} = require("../models");

const create = async (schedules) => {
    //bulkCreate permite crear multiples registro
    const newSchedules = await Schedule.bulkCreate(schedules);
    return newSchedules;
};

const findSchedule = async (clubId) => {
    const schedules = await Schedule.findAll({where: {club_id: clubId}});
    return schedules;
};

const deleteSchedule = async (clubId) => {
    await Schedule.destroy({where: {club_id: clubId}});
};

const deleteScheduleById = async (scheduleId) => {
    await Schedule.destroy({where: {id: scheduleId}});
};

const update = async (scheduleId, scheduleData) => {
    await Schedule.update(scheduleData, {where:{id:scheduleId}});
    const updateSchedule = await Schedule.findOne({where: {id: scheduleId}})
    return updateSchedule;
};

const getOneSchedule = async (scheduleId) => {
    const schedule = await Schedule.findOne({where: {id:scheduleId}});
    return schedule;
};


module.exports = {deleteSchedule, findSchedule, create, update, getOneSchedule, deleteScheduleById};
