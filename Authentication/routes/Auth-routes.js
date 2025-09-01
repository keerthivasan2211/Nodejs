const express=require("express")
const router= express.Router()
const Authcontrol=require("../controllers/Auth-controller")
const handle1=require("../middleware/auth_middleware")
const verify=require("../middleware/admin_middleware")


router.post("/register",Authcontrol.register)
router.post("/login",Authcontrol.login)
router.post("/change",handle1,verify,Authcontrol.changepassword)


module.exports=router