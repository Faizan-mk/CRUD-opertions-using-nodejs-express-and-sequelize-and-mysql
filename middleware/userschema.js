const Joi = require('joi');

const userschema = Joi.object({
    firstname:Joi.string().required(),
    lastname:Joi.string().required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(6).required(),
    age:Joi.number().integer().min(0).required(),
    mobileno:Joi.string().max(12).required(),
    isactive:Joi.boolean().default(true)



})
module.exports={userschema}