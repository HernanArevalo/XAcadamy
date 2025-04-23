const {Club} = require("../models")

const create = async (club) => {
    const newClub = await Club.create(club);
    return newClub;
};

const findUserClub = async (userId) => {
    const userClub = await Club.findOne({where: {user_id: userId}});
    return userClub;
};

const update = async (clubId, clubUpdate) => {
    await Club.update(clubUpdate, {where:{id:clubId}});
    const updateClub = await Club.findOne({where: {id: clubId}})
    return updateClub;
};

const deleteClub = async (clubId) => {
    return await Club.destroy({where: {id: clubId}});
};

module.exports = {create, findUserClub, update, deleteClub};