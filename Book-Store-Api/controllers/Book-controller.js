const { model } = require("mongoose")
const book=require("../Models/books")

const getAllBooks=async(req,res)=>{
    try{

    const allbooks= await book.find({})
    console.log(allbooks)

    if(allbooks.length>0){
        res.status(200).send({message:"List of data",data:allbooks})
    }
    else{
        res.status(404).send({message:"Book length is less than 0"})
    }
}
catch(e){
    res.status(500).send({message:"error in sending data",e})

}

}

const getSinglebyId=async(req,res)=>{
    try{
    const reqid= req.params.id 
    const findBook=await book.findOne({bookid:reqid})

    res.status(200).send({message:"Data found",findBook})
    }
    catch(e){
        res.status(404).send({message:`Error in data ${e}`})
    }
}

const addNewBook=async(req,res)=>{
    try{
        const newone=req.body
        const newbook=await book.create(newone)

        if(newbook){
            res.status(201).send({message:"Book Created",Data:newbook})
        }
        else{
            res.status(404).send({message:"Error in creating Data"})
        }

    }
    catch(e){
        res.status(500).send({
            message:`Error in adding the book ${e}`
        })
    }

}

const updateNewBook=async(req,res)=>{
    try{
    const reqid=req.params.id
    const updateName=req.body
    const findBook=await book.findOneAndUpdate({bookid:reqid},updateName,{new:true})

    if(!findBook){
        res.status(404).send({message:"No book found"})
    }
    console.log(findBook)
    res.status(200).send({message:"Updated Data",data:findBook})
}
catch(e){
    res.status(404).send({message:`error in updating ${e}`})
}

  



}

const DeleteBook=async(req,res)=>{

    try{
        const reqid=req.params.id
        const deleteone=await book.findOneAndDelete({bookid:reqid})
        if(!deleteone){
            res.send(404).status({message:"Error in deleteing data"})
        }
        res.status(200).send({message:"Data has been deleted",data:deleteone})

    }
    catch(e){
        res.status(500).send({message:`Error in deleting data ${e}`})

    }

}

module.exports={
    getAllBooks,
    getSinglebyId,
    addNewBook,
    updateNewBook,
    DeleteBook
    
}