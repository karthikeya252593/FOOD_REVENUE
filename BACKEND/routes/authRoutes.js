const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

const User = require("../models/User");

router.post("/register",async(req,res)=>{

const {username,password,role}=req.body;

if(role==="owner"){

const existingOwner=await User.findOne({role:"owner"});

if(existingOwner){
return res.json({message:"Owner already exists"});
}

}

const hashedPassword=await bcrypt.hash(password,10);

const user=new User({

username,
password:hashedPassword,
role

});

await user.save();

res.json({message:"Registration successful"});

});


router.post("/login",async(req,res)=>{

const {username,password}=req.body;

const user=await User.findOne({username});

if(!user){
return res.json({message:"User not found"});
}

const valid=await bcrypt.compare(password,user.password);

if(!valid){
return res.json({message:"Wrong password"});
}

res.json({
message:"Login successful",
role:user.role
});

});

module.exports=router;