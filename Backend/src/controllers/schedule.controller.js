const { scheduleService } = require("../services");


const create = async (req, res) => {
    try {
        const userId = req.auth.userid;
        const {schedules} = req.body;
        const newSchedules = await scheduleService.createSchedule(userId, schedules);
        return res.status(201).json({ message: "Schedules create successfull", data: newSchedules });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const findAll = async (req, res) => {
    try {
        const userId = req.auth.userid;
        const schedules = await scheduleService.findSchedules(userId);
        return res.status(200).json({ message: "Schedules", data: schedules });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const updateOneSchedule = async (req, res) => {
    try {
        const userId = req.auth.userid;
        const scheduleId = req.params.scheduleId;
        const scheduleData = req.body;
        const updateSchedule = await scheduleService.updateSchedule(userId,scheduleId,scheduleData);
        return res.status(200).json({ message: "Update schedule", data: updateSchedule });
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};

const deleteOneSchedule = async (req, res) => {
    try {
        const userId = req.auth.userid;
        const scheduleId = req.params.scheduleId;
        await scheduleService.deleteSchedule(userId,scheduleId);
        return res.status(200).json({ status: 200 ,message: "Delete schedule"});
    } catch (error) {
        const statusCode = error?.status || 500;
        res.status(statusCode).json( error );
    }
};


module.exports = {create, findAll, updateOneSchedule, deleteOneSchedule};