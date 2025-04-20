const {Schedule} = require("../models");

const findSchedule = async (clubId) => {
    const schedules = await Schedule.findAll({where: {club_id: clubId}});
    return schedules;
};

const deleteSchedule = async (clubId) => {
    await Schedule.destroy({where: {club_id: clubId}});
};

module.exports = {deleteSchedule, findSchedule};
