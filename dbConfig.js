const mongoose=require('mongoose')

//added the project name in b/w / and?
mongoose.connect(process.env.connectionString).then((res)=>{
    console.log("connected to mongoDB")
}).catch((error)=>{
    console.log(error)
}) 