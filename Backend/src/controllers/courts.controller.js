//const { validationResult } = require("express-validator");

const { courtService } = require("../services");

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
    const userId = req.auth.userid;

    const { name, price } = req.body;
    const court = {
      name,
      price
    };
    const newCourt = await courtService.createNewCourt(userId,court);
    return res
      .status(200)
      .json({ message: "create successful", data: newCourt });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const findAllCourts = async (req, res) => {
  try {
    const userId = req.auth.userid;
    const courts = await courtService.findCourts(userId);
    res.status(200).json({
      message: "Courts",
      data: courts,
    });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const updateOneCourt = async(req, res) => {
  try {
    const userId = req.auth.userid;
    const courtId = req.params.courtId;
    const courtData = req.body;
    const court = await courtService.updateCourt(userId, courtId, courtData);
    res.status(200).json({
      message: "Update curt successful",
      data: court,
    });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const deleteOneCourt = async (req, res) => {
  try {
    const userId = req.auth.userid;
    const courtId = req.params.courtId;
    await courtService.deleteCourt(userId, courtId);
    res.status(200).json({
      status: 200,
      message: "Delete curt successful"
    });
  } catch (error) {
    res.status(400).json({ error });
  }
};



module.exports = { createCourt, findAllCourts, updateOneCourt, deleteOneCourt };
