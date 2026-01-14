const multer=require('multer')
// storage:-
const storage=multer.diskStorage({
   


      // location to store files
      // multer fns have 3 args, request,file and a callback fn 
      // we describe the opertions inside the callback fn--
       destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
   
      // modify the fileName
       filename:(req,file,cb)=>{
        let date= Date.now()
        cb(null,`BookStore-resume-${date}-${file.originalname}`)
       }
     
    })  
 // file filter:- to filter the filr accoding type.fileSise etc    
 const fileFilter=(req,file,cb)=>{
    if(file.mimetype=="application/pdf"){
        //proceed to save
        cb(null,true)
    }
    else{
        // return an error
        cb(null,false)
    }
 } 
 const multerConfig=multer({storage,fileFilter})
 module.exports=multerConfig