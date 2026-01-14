const bookModel = require("../models/bookModel");
exports.AddBookController = async (req, res) => {
    console.log(req.user)
    console.log(req.body)
  try {
    let {
      title,
      author,
      noOfPages,
      imgUrl,
      price,
      discountPrice,
      
      abstract,
      publisher,
      ISBN,
      language,
      category,
      // uploadImages,:-files that are uploaded only with available files at re.files
    } = req.body;
    let imageArray=[]
    req.files.forEach((eachFile)=>imageArray.push(eachFile.filename))
     //useMail comes From token ,we will decode the token in the middleware and updstes the request (add anew key named user and its value as email)
    let userMail = req.user;
   
    if (
      title &&
      author &&
      noOfPages &&
      imgUrl &&
      price &&
      abstract &&
      publisher &&
      ISBN &&
      language &&
      category 
    ) {
console.log("sec")
      
      //proceed to add data
      //to check if any book alredy dded
      // find returns an array ,even if there is no elements it returns an empty array
      let exisitingBook = await bookModel.findOne({ title: title });
      if (exisitingBook) {
        res
          .status(409)
          .json({ meassage: "Book wuth this title namme is alredy added" });
      } else {
        let newBook = new bookModel({
          title,
          author,
          noOfPages,
          imgUrl,
          price,
          discountPrice,
          abstract,
          publisher,
          ISBN,
          language,
          category,
          uploadedImages:imageArray,
          userMail,
        });
        await newBook.save();
        res.status(200).json({ message: "SuccesFully Added", newBook });
      }
    }
    else{
      res.status(400).json({message:"pls fll the form"})
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went Wrong" });
  }
};
exports.getAllBookController=async(req,res)=>{
  try {
    let searchKey= req.query.search
    let query={
      title:{
        $regex: searchKey,
        $options : 'i'
      }

    }
    let bookData=await bookModel.find(query)
    res.status(200).json({message:"data fetched succesfully",bookData})
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Something went wrong"})
  }
}
exports.getlimitedBooks=async(req,res)=>{
  try {
    let limitedData=await bookModel.find().limit(6)
    res.status(200).json({message:"loading....",limitedData})

  } catch (error) {
    console.log(error)
    res.status(500).json({message:"something went wrong"})
  }
}
exports.getSingleBook=async (req,res) => {
  try {
    let id=req.params.id
    let singlBookdata=await bookModel.findById({_id:id})
    res.status(200).json({message:"data of that book",singlBookdata})
    
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Something went wrong"})
  }
}
