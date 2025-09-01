
const jwt=require("jsonwebtoken")
require("dotenv").config()
const auth_user=async(req,res,next)=>{
   
        const  authHeader=req.headers["authorization"]

        const verifytoken=authHeader && authHeader.split(" ")[1]
        console.log(verifytoken)

        if(!verifytoken){
            return res.status(500).send({message:"Json token not provided"})
        }
        try{
            const token=jwt.verify(verifytoken,process.env.JWT)

            console.log(token)

            req.userinfo=token
            next()
        }
    
    catch(err){
        res.status(500).send({
            message:"Error in jsontoken"
        })

    }
}

module.exports=auth_user