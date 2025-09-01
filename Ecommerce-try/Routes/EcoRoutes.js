const express=require("express")
const router=express.Router()
const control=require("../Controller/Ecocontroller")

router.get("/",control.getall)
router.post("/add",control.additem)
router.get("/get/:id",control.getbyid)
router.put("/up/:id",control.updatebyid)
// router.delete("/del/:id",control.deletebyid)

module.exports=router
