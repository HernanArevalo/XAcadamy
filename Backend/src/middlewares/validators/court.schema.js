const { celebrate, Joi, Segments } = require('celebrate');



const courtNew =  celebrate({
   [Segments.BODY]: Joi.object().keys({
    name: Joi.string().min(4).max(30).required(),
    club_id: Joi.number().required(),    
   }),
  });
 

  module.exports = {courtNew};