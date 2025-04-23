const express = require("express");
const router = express.Router();

const {courts: controller} = require("../controllers");
//const { body } = require("express-validator");

var {validator} = require('../middlewares');

//validator.courtsNew

router.post("/create", validator.courtNew, controller.createCourt);

router.get("/", controller.findAllCourts);

router.put("/update/:courtId", controller.updateOneCourt);

router.delete("/delete/:courtId", controller.deleteOneCourt);

// Alternativas: Elias decidilo vos
//router.get("/all", controller.findAllCourts);
//router.get("/list", controller.findAllCourts);

module.exports = router;
