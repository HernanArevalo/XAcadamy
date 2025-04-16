
const express = require('express');
var router = express.Router();

var {reservations:controller} = require('../controllers');

var {validator} = require('../middlewares');



router.get('/list', controller.list); 
router.get('/search', controller.search); 
router.post('/create',validator.reservationCreate, controller.create); 




module.exports = router;  