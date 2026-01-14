const userModel = require("../models/userModel");
const jwt=require('jsonwebtoken')
exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let password = req.body.password;
    let email = req.body.email;

    if (userName && password && email) {
      //reg logic

      // mongoDb ayond promise return so asyn fn akki await koduknm
      let exisitingRegister = await userModel.findOne({ email: email });
      if (exisitingRegister) {
        res
          .status(409)
          .json({ message: "user with this email id is alredy registered" });
      }
      else{
        let newReg=new userModel({userName,password,email})
           await newReg.save()
        res.status(201).json({message:'SuccessFully Added',newReg})
        
      }
    } else {
      res.status(400).json({ message: "please fill the field" });
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Something Went Wrong" });
  }
};

exports.loginUser=async(req,res)=>{
  try {
    let {email}=req.body
    let {password}=req.body
    let exisitingUser=await userModel.findOne({email:email})
    if(exisitingUser){
      if(exisitingUser.password==password){
        let payload={
          userName:exisitingUser.userName,
          email:exisitingUser.email,
          userType:exisitingUser.userType
        }
        let token=jwt.sign(payload,process.env.jwtSecretKey)
        res.status(200).json({message:"Login Success",token,exisitingUser})
      }else{
        res.status(400).json({message:"invalid user"})
      }
    }else{
      res.status(400).json({message:"User with this email Id does not exist"})
    }
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Error occured in server"})
  }
}
exports.googleLoginApi=async(req,res)=>{
  try {
    let {email,userName,proPic}=req.body
    let exisitingUser=await userModel.findOne({email:email})
    if(exisitingUser){
      //login logic
          let payload={
          userName:exisitingUser.userName,
          email:exisitingUser.email,
          userType:exisitingUser.userType
        }
        let token=jwt.sign(payload,process.env.jwtSecretKey)
        res.status(200).json({message:"Login Success",token,exisitingUser})
    }else{
      // register login
      let newReg=new userModel({userName,password:"googlePswd",email,proPic})
           await newReg.save()
           let payload={
            userName:newReg.userName,
            email:newReg.email,
            userType:newReg.userType

           }
           let token=jwt.sign(payload,process.env.jwtSecretKey)
            res.status(201).json({message:"Login Success",token})
    }
  } catch (error) {
    res.status(500).json({message:"Something went wrong"})
  }
}