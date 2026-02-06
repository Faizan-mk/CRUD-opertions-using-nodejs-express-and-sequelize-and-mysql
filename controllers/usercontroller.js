const joi =require('joi');
const { userschema } = require("../middleware/userschema")
const { usermodle } = require("../models/usermodle");



const createuser= async(req,res)=>{
   try {
    //valide req.body usernshacema
   const {error}  =userschema.validate(req.body);
   if(error) return res.status(400).json({message:error.details[0].message})
 // create user
const user=await usermodle.create(req.body);
return res.status(201).json(user)

   } catch (error) {
    console.error(error)
    return res.status(500).json({error:error.message})
   }
}

const getuser=async(req,res)=>{
    try {
        const users= await usermodle.findAll();
    return res.status(200).json({users})
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:error.message})

    }
    

}

const getuserbyid= async(req,res)=>{
    try {
        const user=await usermodle.findByPk(req.params.id)
    if(!user) return res.status(404).json({message:"user not found"})
        return res.status(200).json(user)
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:error.message})
    }
    

}

const updateuser= async(req,res)=>{
    try {
   const {error} = userschema.validate(req.body)
   if(error) return res.status(400).json({message:error.details[0].message})

    const user= await usermodle.findByPk(req.params.id)
    if(!user) return res.status(404).json({message:"user not found"})
        await user.update(req.body)
    return res.status(200).json(message="user updated successfully")
    } catch (error) {
        console.error(error)
        return res.status(500).json({error:error.message})
    }

}

const deleteuser= async(req,res)=>{
 try {
    const user= await usermodle.findByPk(req.params.id)
    if(!user) return res.status(404).json({message:"user not found"})
    await user.destroy();
    return res.status(200).json({message:"user deleted successfully"})
 } catch (error) {
    console.error(error)
    return res.status(500).json({error:error.message})
 }
}

module.exports={createuser , getuser, getuserbyid,updateuser,deleteuser}