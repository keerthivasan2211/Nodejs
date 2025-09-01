const admin_verify=(req,res,next)=>{
    if(req.userinfo.role!="admin"){
        return res.status(404).json({message:"Admin users only allowed"})

    }
   
    next()
}

module.exports=admin_verify