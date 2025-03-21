const express = require("express");
const router = express.Router();
const courtController = require("../controllers/court.controller");
const { body } = require("express-validator");

router.post(
  "/create",
  [
    body("court_name").notEmpty().withMessage("Enter a name court"),
    body("court_price").notEmpty().withMessage("Enter a price court"),
  ],
  courtController.createCourt
);

router.get("/all", courtController.findAllCourts);

module.exports = router;
