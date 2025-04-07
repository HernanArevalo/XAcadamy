require("dotenv").config();

var config = {};


    /**
     * App Port
     */
     config.appPort= process.env.PORT || 3000,
  
    /**
     * Database
     */
    
    //console.log("config env:",process.env);

    //console.log("WARNING: config env: TODO BORRAR");
     
    config.dbUrl= process.env.DATABASE_URL;


    
    /**
     * JWT
     */

    config.jwtSecret= process.env.JWT_SECRET,
    config.jwtAlgorithm=process.env.JWT_ALGORITHM,
    config.jwtExpiration= process.env.JWT_EXPIRATION

    //console.log("config:",config);
    console.log("----- Config from env. file---------");    
    console.log(config);
    console.log("------------------------------------"); 


    module.exports = config;

/*


*/
/*
es lo mismo qe
var config = {};

config.twitter = {};
config.redis = {};
config.web = {};

config.default_stuff =  ['red','green','blue','apple','yellow','orange','politics'];
config.twitter.user_name = process.env.TWITTER_USER || 'username';
config.twitter.password=  process.env.TWITTER_PASSWORD || 'password';
config.redis.uri = process.env.DUOSTACK_DB_REDIS;
config.redis.host = 'hostname';
config.redis.port = 6379;
config.web.port = process.env.WEB_PORT || 9980;

module.exports = config;
*/