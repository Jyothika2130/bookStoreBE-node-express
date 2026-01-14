const jwt = require('jsonwebtoken')
const  jwtAdminMiddleware = (req,res,next)=>{

    //token is passed from client to server via authorization key in request headers

    //we user bearer token here,so we need to remove the bearer keyword and separate token from it
    //since it is a string we converted it into an array using split method
    //and we will get the token from 1st index
    let token = req.headers.authorization.split(" ")[1]

    try {
        if(token){
            let decodedData = jwt.verify(token,process.env.jwtSecretKey)
            if(decodedData){
                //next and update the request
                if(decodedData.userType=='admin'){
                    req.user = decodedData.email
                next()
                }
                else{
                    res.status(403).json({message:'This operation can only be done by admin'})
                }
            }
            else{
                res.status(401).json({message:"Invalid token. please ,login"})
            }
        }
        else{
            res.status(401).json({message:"Token is required,please login"})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong while validating token, please try to login again"})
    }
}

module.exports = jwtAdminMiddleware