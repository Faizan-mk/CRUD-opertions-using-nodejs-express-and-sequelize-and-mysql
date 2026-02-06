require('dotenv').config();
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const { usermodle } = require('../models/usermodle')                                                         


exports.register= async(req,res)=>{
const{username,password}=req.body
const hashpassord= await bcrypt.hash(password,10)
try {
    const user=await usermodle.create({username,password:hashpassord})
    return res.json({message:"user created succefully",user})
} catch (error) {
    return res.status(500).json({error:"server error"})
}

}

exports. login=async(req,res)=>{
const{username,password}=req.body
const user=await usermodle.findOne({
    where:{
        username
    }
})
if(!user || !await bcrypt.compare(password, user.password )){
    return res.status(401).json({message:"invalid credentials"})
}
const token=jwt.sign({userid:user.id}, process.env.JWT_SECRET ,{expiresIn: process.env.JWT_EXPIRE })
res.json({message:"login succfuuly",token})
}

exports.getUser = async (req, res) => {
    try {
        const userId = req.user.userid;
        const user = await usermodle.findByPk(userId);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        return res.json({ message: "User retrieved successfully", user });
    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
}

exports.getUsers = async (req, res) => {
    try {
        const users = await usermodle.findAll();
        return res.json({ message: 'Users retrieved', users });
    } catch (error) {
        return res.status(500).json({ error: 'Server error' });
    }
}

exports.updateUser = async (req, res) => {
    try {
const{username,password}=req.body
const hashpassord= await bcrypt.hash(password,10)

              
        const user = await usermodle.findByPk(id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        
        await user.save();
        const safeUser = { id: user.id, username: user.username };
        return res.json({ message: 'User updated', user: safeUser });
    } catch (error) {
        return res.status(500).json({ error: 'Server error' });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        if (req.user.userid !== id) {
            return res.status(403).json({ message: 'Forbidden: cannot delete other users' });
        }

        const user = await usermodle.findByPk(id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        await user.destroy();
        return res.json({ message: 'User deleted' });
    } catch (error) {
        return res.status(500).json({ error: 'Server error' });
    }
}