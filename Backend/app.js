const config = require("./src/config");
const express = require("express");

const cors = require("cors");
//const sequelize = require("./config/database");
const routes = require("./src/routes");

const { isCelebrateError } = require('celebrate');
const {isAuthenticated} = require('./src/middlewares');
const userRouter = require("./src/routes/user.routes");

const app = express();

// ------------------------------------------------------------
// Declare Midlewares
// ------------------------------------------------------------
//app.use(cors({origin: 'http://192.168.1.109:3000'}));
const corsConfig = {
  credentials: true,
  origin: ["http://localhost:4200"],
  methods: "HEAD,GET,POST,PUT,DELETE,OPTIONS",
  maxAge: 1728000,
  //preflightContinue: false,  optionsSuccessStatus: 204
};
app.use(cors(corsConfig));
//app.use(cors({credentials: true, origin: ['http://192.168.1.109:3000','http://localhost:5000']}));

app.use(express.json()); //json to body

// Debug middleware
app.use((req, res, next) => {
  console.log("---------------------", req.method, ": ", req.originalUrl);
  //console.log("req.body:",req.body);
  //console.log("req.headers:",req.headers);
  next();
});

// Authentication middleware
//
//app.use(isAuthenticated.unless({ path: ["/","/sessions"] }));
// ------------------------------------------------------------

// ---------------------------------
// Rutas
//----------------------------------

app.get("/", function (req, res) {
  return res.send("Hello World");
});

// test a protected route

app.get("/protected", isAuthenticated, (req, res) => {
  //console.log("protected:")
  res.json({ status: 200, authenticated: true });
});


app.use('/sessions', routes.sessions);
app.use('/reservations',isAuthenticated, routes.reservations);


// Las siguientes rutas estan sin authenticar para facilitar el desarrollo 
app.use('/clubs', routes.clubs);
//app.use('/clubs',isAuthenticated, routes.clubs);


app.use("/courts", isAuthenticated, routes.courts);
//app.use("/courts", isAuthenticated, routes.courts);

app.use("/sessions", userRouter);

app.use("/schedules", isAuthenticated, routes.schedules);

//---------------------------------
//  Error handlers
//---------------------------------
//  Unauthorized custom error handler

app.use((err, req, res, next) => {
  //console.log("Error:",err.name);
  if (err.name === "UnauthorizedError") {
    res
      .status(401)
      .json({ status: 401, message: "Unauthorized. Invalid token!" });
  } else {
    next(err);
  }
});

//---------------------------------
// Celebrate validation error handling
//---------------------------------
const errorHandling = (err, req, res, next) => {
  if (isCelebrateError(err)) {
    const errorBody = err.details.get("body");
    return res.send({
      status: 400,
      message: "Invalid request data",
      errors: errorBody.details[0].message.split('"').join(""),
    });
  }
  return next(err);
};

//app.use(errors());// celebrate error handler
app.use(errorHandling);

//---------------------------------
//  Run the server
//---------------------------------

(async () => {
  app.listen(config.appPort, () => {
    console.log(`Server running on port ${config.appPort}`); //${PORT}
  });
})();
