require('dotenv').config()
//this configuration the .env file to the application .the data inside the .env file will be accessible throghout the application the process global object
require('./dbConfig')
const express=require('express')
const cors=require('cors')
const router =require('./Routes')

const server=new express()
server.use(cors())
server.use(express.json())
server.use('/uploads',express.static('./uploads'))
// for serve static files to front end

server.use(router)
const port=3000
server.listen(port,()=>{
    console.log('server is listening',port)
})