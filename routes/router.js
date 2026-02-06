const express=require('express');
const { createuser, getuser, getuserbyid, updateuser, deleteuser } = require('../controllers/usercontroller');
const { jwtVerification } = require('../middleware/jwtverification');

const router=express.Router();
//create a new user
router.post('/add',createuser)
//get a new user
router.get('/getusers',jwtVerification,getuser)
//get a new user by id
router.get('/getuser/:id',jwtVerification,getuserbyid)
//update a new user
router.put('/updateuser/:id',jwtVerification,updateuser)
//delete a new user
router.delete('/deleteuser/:id',jwtVerification,deleteuser)



module.exports={router}