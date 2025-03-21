const express = require("express");
require("dotenv").config();
const bodyParser = require("body-parser");
const cors = require("cors");
const sequelize = require("./src/config/database");
const courtRouter = require("./src/routes/court.route");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/court", courtRouter);

(async () => {
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`); //${PORT}
  });
})();
