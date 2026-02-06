const express=require('express');
const { register, login, getUser, getUsers, updateUser, deleteUser } = require('../controllers/authcontrooler');
const { jwtVerification } = require('../middleware/jwtverification');
const authrouter=express.Router();



authrouter.post('/login',login)
authrouter.post('/register',register)
authrouter.get('/user', jwtVerification, getUser)

authrouter.get('/users', jwtVerification, getUsers)
authrouter.put('/user/:id', jwtVerification, updateUser)
authrouter.delete('/user/:id', jwtVerification, deleteUser)

module.exports={authrouter}
