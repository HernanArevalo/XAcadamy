const express = require("express");
const bodyParser = require("body-parser");  
const cors = require("cors");
const { playerRouter, userRouter } = require("./routes");

const app = express(); 

app.use(cors());
app.use(bodyParser.json());

app.use("/", userRouter);

(async () => {    
    app.listen(PORT, () => {
        console.log(`ESCUCHANDO PETICIONES EN EL PUERTO X`);  //${PORT}
    });
})();