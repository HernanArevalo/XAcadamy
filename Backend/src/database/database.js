// config database
const { Sequelize } = require("sequelize");
const config = require('../config');

//console.log("-----Sequelize config---------");    
//console.log(config.dbUrl);

const sequelize = new Sequelize(config.dbUrl, {
  dialect: "postgres",
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false },
  },
  logging: false,
});

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log("Neon connection successful");
  } catch (error) {
    console.error("error connect to database: ", error);
  }
}

testConnection();

module.exports = sequelize;
