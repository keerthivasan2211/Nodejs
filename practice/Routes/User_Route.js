const express=require("express")
const add1=require("../Controller/User_Controller")

const router=express.Router()

router.post("/add",add1.register)
router.post("/login",add1.login)

module.exports=router
