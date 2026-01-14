const jwt=require('jsonwebtoken')
const jwtMiddleware= (req,res,next)=>{
    //token is passed from client to server via request headers in authorization key
    // we use bearer toke here ,so we need to remove the bearer keyword and seperate token from it
    //since it is string ,we converted it into an array using split method
    //and we will get the token frome first index
    let token=req.headers.authorization.split(" ")[1]
    //verification of token
    try {
        if(token){
            let decodedData=jwt.verify(token,process.env.jwtSecretKey)
            if(decodedData){
                //next and update the requste
                req.user=decodedData.email
                next()
            }
            else{
                res.status(401).json({Message:"invalid token ,please login"})
            }
        }
        else{
            res.status(401).json({meassage:"Token is required ,please login"})
        }
        
    } catch (error) {
        console.log(error)
        res.status(500).json({Message:"Something went wrong while validating token,please try login again"})
        
    }
}
module.exports=jwtMiddleware