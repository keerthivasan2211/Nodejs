const Auth=require("../Models/Author")
const Book = require("../Models/Book")

const addauthor=async(req,res)=>{
    try{
        const newbook=new Auth(req.body)

        await newbook.save()

        return res.status(201).json({message:"created",data:newbook})

    }
    catch(e){
       return res.status(400).json({message:"Error in adding data"})
    }
}

const addbook=async(req,res)=>{
    try{
        const newbook=new Book(req.body)

        await newbook.save()

        return res.status(201).json({message:"created",data:newbook})

    }
    catch(e){
        return res.status(400).json({message:"Error in adding data"})
     }
}

const getbook=async(req,res)=>{

    try{
        console.log(req.params.id)
        const newbook = await Book.findById(req.params.id).populate("author");


        console.log(newbook)



        return res.status(201).json({message:"created",data:newbook})

    }
    catch(e){
        return res.status(400).json({message:"Error in adding data"})
     }
}

module.exports={addauthor,addbook,getbook}