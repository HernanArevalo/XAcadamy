const { celebrate, Joi, Segments } = require('celebrate');



const newUser =  celebrate({
   [Segments.BODY]: Joi.object().keys({
    firstname: Joi.string().min(4).max(30).required(),
    lastname: Joi.string().min(4).max(30).required(), 
    email: Joi.string().min(4).max(30).required(),
    password: Joi.string().min(6).required(),
    phone: Joi.string().min(6).required()
   }),
  });
 

  module.exports = {newUser};