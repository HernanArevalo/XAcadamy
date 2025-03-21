const Court = require("../models/court.model");

const create = async (court) => {
  const newCourt = await Court.create(court);
  return newCourt;
};

const findCourtByName = async (name) => {
  const court = await Court.findOne({ where: { court_name: name } });
  return court;
};

const findAllCourt = async () => {
  const courts = await Court.findAll();
  return courts;
};

module.exports = { create, findCourtByName, findAllCourt };
