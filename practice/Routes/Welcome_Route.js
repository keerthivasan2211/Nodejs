


const express=require("express")
const router=express.Router()
const usermiddle=require("../middleware/auth_middle")

const adminuser=require("../middleware/adminuser")

router.get("/welcome",usermiddle,adminuser,(req,res)=>{
    console.log("vasan")
    const{_id,Name,role,email}=req.userinfo
    return res.status(200).json({
        user:{
            _id,
            Name,role,email
        }
    })
})


module.exports=router