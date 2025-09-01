const jwt=require("jsonwebtoken")
require("dotenv").config()

const auth=(req,res,next)=>{
    
    const authHeader=req.headers["authorization"];

    const token=authHeader && authHeader.split(" ")[1]

    if(!token){
        return res.status(404).json({success:false,message:"Not autheticated"})
    }

    try{
        const verfifytoken=jwt.verify(token,process.env.JWT)
        

        req.userinfo=verfifytoken
     
        next()

    }
    catch(err)
    {
       
        return res.status(404).json({success:false,message:"Not autheticated"})
    }
    

}

module.exports=auth