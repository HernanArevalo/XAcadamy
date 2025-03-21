const courtProvider = require("../providers/court.provider");

const createNewCourt = async (court) => {
  //court exist?
  const courtExist = await courtProvider.findCourtByName(court.court_name);
  if (courtExist) {
    throw { status: 400, message: "Court already exists" };
  }
  //createCourt
  return await courtProvider.create(court);
};

const findCourts = async () => {
  return await courtProvider.findAllCourt();
};

module.exports = { createNewCourt, findCourts };
