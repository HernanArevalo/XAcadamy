const Court = require("../models/court");

const create = async (court) => {
  const newCourt = await Court.create(court);
  return newCourt;
};

const findCourtByName = async (name) => {
  const court = await Court.findOne({ where: { name: name } });
  return court;
};

const findAllCourt = async () => {
  const courts = await Court.findAll();
  return courts;
};

const getOneCourt = async (courtId) => {
  const court = await Court.findOne({where:{id:courtId}});
  return court;
}

const findAllCourtClub = async (clubId) => {
  const courts = await Court.findAll({where: {club_id: clubId}});
  return courts;
};

const update = async (courtId, courtUpdate) => {
  await Court.update(courtUpdate, {where:{id:courtId}});
  const updateCourt = await Court.findOne({where: {id: courtId}})
  return updateCourt;
};

const deleteCourts = async (clubId) => {
  await Court.destroy({where: {club_id: clubId}});
};

const deleteCourtById = async (courtId) => {
  await Court.destroy({where: {id: courtId}});
};

module.exports = { create, findCourtByName, findAllCourt, findAllCourtClub, deleteCourts, update, deleteCourtById, getOneCourt };
