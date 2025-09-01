const express= require("express")
const router= express.Router()
const BookController=require("../controllers/Book-controller")


router.get("/",BookController.getAllBooks )
router.get("/get/:id",BookController.getSinglebyId)
router.post("/add",BookController.addNewBook)
router.put("/edit/:id",BookController.updateNewBook)
router.delete("/delete/:id",BookController.DeleteBook)


module.exports=router