const express=require("express")

const handle1=require("../middleware/auth_middleware")
const verify=require("../middleware/admin_middleware")
const imageverify=require("../middleware/image_middleware")
const image_middleware = require("../middleware/image_middleware")
const uploadImage=require("../controllers/Image_controller")

const router=express.Router()


router.post("/up",handle1,verify,image_middleware.single("image"),uploadImage.imaagecontroller)
router.get("/getimage",handle1,verify,uploadImage.getimage)
router.delete("/deleteimage/:id",handle1,verify,uploadImage.delteimage)

module.exports=router