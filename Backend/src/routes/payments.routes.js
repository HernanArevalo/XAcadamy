const express = require('express');
const router = express.Router();

const { payments: controller } = require('../controllers');
const { validator } = require('../middlewares');

router.post('/create', controller.createPayment);


module.exports = router;
