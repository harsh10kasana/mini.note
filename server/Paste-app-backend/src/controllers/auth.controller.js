const userModel = require("../models/users.model"); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

async function registerUser(req, res) {
    const { email, password } = req.body;
    
    const isuserExist=await userModel.findOne({email});
    if(isuserExist){
        return res.status(409).json({message:"User already exists"})
    }

    const hashedPassword=await bcrypt.hash(password,10);


    const user=await userModel.create({email,password:hashedPassword});

    const token =jwt.sign({id:user._id},process.env.JWT_SECRET)
res.clearCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "none"
});

    res.status(201).json({ message: "User registered successfully" ,user});
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    const user=await userModel.findOne({email});
    if(!user){
        return res.status(404).json({message:"User not found"})
    }

    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(401).json({message:"Invalid password"})
    }

    const token =jwt.sign({id:user._id},process.env.JWT_SECRET)
res.clearCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "none"
});

    res.status(200).json({ message: "User logged in successfully" ,user});
}

async function logoutUser(req, res) {
    res.clearCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "none"
});

    res.status(200).json({ message: "User logged out successfully" });
}
async function getMe(req, res) {
    const user = await userModel.findById(req.userId).select("-password");
    res.status(200).json({ user });
}


module.exports={
    registerUser,
    loginUser,
    logoutUser,
    getMe
}