const express=require("express")

const router=express.Router()

const addbook=require("../controllers/Book_add")

router.post("/addbook",addbook.addbook)
router.get("/addauthor/:id",addbook.getbook)

module.exports=router