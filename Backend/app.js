const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

(async () => {
  app.listen(3000, () => {
    console.log(`ESCUCHANDO PETICIONES EN EL PUERTO X`); //${PORT}
  });
})();
