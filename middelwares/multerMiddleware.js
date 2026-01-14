const multer=require('multer')
// storage:-
const storage=multer.diskStorage({
   


      // location to store files
      // multer fns have 3 args, request,file and a callback fn 
      // we describe the opertions inside the callback fn--
       destination:(req,file,callBack)=>{
        callBack(null,'./uploads')
    },
   
      // modify the fileName
       filename:(req,file,callBack)=>{
        let date= Date.now()
        callBack(null,`BookStore-${date}-${file.originalname}`)
       }
     
    })  
 // file filter:- to filter the filr accoding type.fileSise etc    
 const fileFilter=(req,file,callBack)=>{
    if(file.mimetype=="image/png"|| file.mimetype=="image/jpeg"|| file.mimetype=="image/jpg"){
        //proceed to save
        callBack(null,true)
    }
    else{
        // return an error
        callBack(null,false)
    }
 } 
 const multerConfig=multer({storage,fileFilter})
 module.exports=multerConfig