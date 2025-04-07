//const { validationResult } = require("express-validator");
const courtService = require("../services/court");

const createCourt = async (req, res) => {
  try {
    /*
    const errors = validationResult(req);

    //if error validator contain error
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validator error",
        error: errors.array().map((error) => error.msg),
      });
    }*/

    const { court_name, court_price } = req.body;
    const court = {
      name: court_name,
      price: court_price,
    };
    const newCourt = await courtService.createNewCourt(court);
    return res
      .status(200)
      .json({ message: "create successful", data: newCourt });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const findAllCourts = async (req, res) => {
  try {
    const courts = await courtService.findCourts();
    res.status(200).json({
      message: "Courts",
      data: courts,
    });
  } catch (error) {
    res.status(400).json({ error });
  }
};

module.exports = { createCourt, findAllCourts };
