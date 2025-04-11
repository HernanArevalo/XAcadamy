const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const userController = require("../controllers/sessions.controller");

router.post(
  "/registerUser",
  [
    body("firstname").notEmpty().withMessage("firstname is required"),
    body("lastname").notEmpty().withMessage("lastname is required"),
    body("email").isEmail().withMessage("Enter a valid email address"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),
    body("phone").notEmpty().withMessage("Entrer you phone"),
  ],
  userController.createUser
);

module.exports = router;
