const { celebrate, Joi, Segments } = require('celebrate');



const newClub =  celebrate({
   [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(4).max(30).required(),
    address: Joi.string().min(5).required(),
    email: Joi.string().required(),
    phone: Joi.string().required(),   
   }),
  });
 

  module.exports = {newClub};