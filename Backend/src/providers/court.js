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

const findAllCourtClub = async (clubId) => {
  const courts = await Court.findAll({where: {club_id: clubId}});
  return courts;
};

const deleteCourts = async (clubId) => {
  await Court.destroy({where: {club_id: clubId}});
};

module.exports = { create, findCourtByName, findAllCourt, findAllCourtClub, deleteCourts };
