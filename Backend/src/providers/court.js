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

module.exports = { create, findCourtByName, findAllCourt };
