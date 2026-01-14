const jobModel = require("../models/jobModel");

exports.addJob = async (req, res) => {
  try {
    let {
      jobId,
      jobRole,
      jobDesc,
      publishedDate,
      lastDate,
      salary,
      experience,
    } = req.body;

    let newJob=new jobModel({
      jobId,
      jobRole,
      jobDesc,
      publishedDate,
      lastDate,
      salary,
      experience,
    })
    await newJob.save()
    res.status(201).json({message:"Successfully Added"})
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};


exports.getJobs=async(req,res)=>{
    try {
        let allJobs=await jobModel.find()
        res.status(200).json(allJobs)
    } catch (error) {
        console.log(error)
    res.status(500).json({ message: "something went wrong in server" });
    }
}

exports.deleteJob=async(req,res)=>{
    try {
        let {id}=req.params
        let deletJob=await jobModel.findByIdAndDelete({_id:id})
        res.status(200).json({message:"successfully deleted"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong in server"})
    }
}