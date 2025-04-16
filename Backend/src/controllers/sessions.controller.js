const argon2 = require("argon2");
const jwt = require("jsonwebtoken");
var config = require("../config");
const { validationResult } = require("express-validator");
const userService = require("../services/user");

var { User } = require("../models");

const generateToken = (payload) => {
  const signature = config.jwtSecret;
  const algorithm = config.jwtAlgorithm;
  const expiresIn = config.jwtExpiration;
  //console.log('generateToken argument:',user);
  //console.log('generateToken payload:',payload);
  return jwt.sign(payload, signature, { algorithm, expiresIn });
};

const create = async (req, res) => {
  //console.log("Session create:",req.body);

  const { username, password } = req.body;

  //https://sequelize.org/docs/v6/core-concepts/model-querying-finders/#findone

  var user = await User.findOne({ where: { email: username } }); //,{ raw: true}

  if (user == null) {
    res.json({ status: 401, message: "Autenticación fallida" });
    return;
  }

  //console.log("Session create:",user);
  //console.log("argon2.verify:",argon2.verify(user.hash, password) );
  const validPassword = await argon2.verify(user.password, password);
  if (validPassword) {
    // Crear el token

    const token = generateToken({ userid: user.id, username: user.email }); //,userid:user.id
    const username = user.email;

    res.json({ status: 200, username, token, user });
    
  } else {
    res.json({ status: 401, message: "Autenticación fallida" });
  }
};

const createUser = async (req, res) => {
  try {
    const errors = validationResult(req);

    //if error validator contain error
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validator error",
        error: errors.array().map((error) => error.msg),
      });
    }

    const { firstname, lastname, email, password, phone } = req.body;
    const user = {
      firstname,
      lastname,
      email,
      password,
      phone,
    };

    const newUser = await userService.createUser(user);
    return res
      .status(200)
      .json({ message: "create user successful", data: newUser });
  } catch (error) {
    res.status(400).json({ error });
  }
};

module.exports = { create, createUser };
