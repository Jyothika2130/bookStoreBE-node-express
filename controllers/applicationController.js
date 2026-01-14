const applicationModel = require("../models/applicationModel");

exports.applyJob = async (req, res) => {
  try {
    let {
      fullName,
      email,
      phoneNumber,
      jobId,
      jobRole
    } = req.body;
    let resume=req.file.filename

 let existingApplication=await applicationModel.findOne({email,jobId})
 if(existingApplication){
    res.status(409).json({message:"already applied"})
 }

   else{
     let newApplication=new applicationModel({
      fullName,
      email,
      phoneNumber,
      jobId,
      jobRole,resume
    })
    await newApplication.save()
    res.status(201).json({message:"Successfully applied"})
   }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};


exports.getAllApplication=async(req,res)=>{
    try {
        let allApplication=await applicationModel.find()
        res.status(200).json(allApplication)
    } catch (error) {
        console.log(error)
    res.status(500).json({ message: "something went wrong in server" });
    }
}

// exports.deleteJob=async(req,res)=>{
//     try {
//         let {id}=req.params
//         let deletJob=await jobModel.findByIdAndDelete({_id:id})
//         res.status(200).json({message:"successfully deleted"})
//     } catch (error) {
//         console.log(error)
//         res.status(500).json({message:"Something went wrong in server"})
//     }
// }