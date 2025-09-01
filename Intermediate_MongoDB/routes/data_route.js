const express=require("express")

const router=express.Router()

const datacontroller=require("../controllers/data_add")

router.post("/add",datacontroller.adddata)
router.get("/get",datacontroller.filterdata)
router.get("/get1",datacontroller.getitems)

module.exports=router