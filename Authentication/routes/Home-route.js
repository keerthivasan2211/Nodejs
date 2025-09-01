const express= require("express")
const handle1=require("../middleware/auth_middleware")
const verify=require("../middleware/admin_middleware")

const route=express.Router()

route.get("/welcome",handle1,verify,(req,res)=>{
    const{userid,username,role}=req.userinfo;

    res.status(200).json({user:{
        _id:userid,
        name:username,
        role:role
    }})
})

module.exports=route