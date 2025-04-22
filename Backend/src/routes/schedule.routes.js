
const express = require('express');
const router = express.Router();

const {schedules: controller} = require("../controllers");

router.post("/create", controller.create);

router.get("/", controller.findAll);

router.put("/update/:scheduleId", controller.updateOneSchedule);

router.delete("/delete/:scheduleId", controller.deleteOneSchedule);

module.exports = router;

