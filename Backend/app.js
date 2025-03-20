const express = require("express");
require("dotenv").config();
const bodyParser = require("body-parser");
const cors = require("cors");
const sequelize = require("./src/config/database");

const app = express();

app.use(cors());
app.use(bodyParser.json());

(async () => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`); //${PORT}
  });
})();
