
const book = require("../Models/EcoModel")
const additem=async(req,res)=>{
    try{
        const data=req.body
        console.log(data)
        const newone=await book.create(data)
        console.log(newone)
        if(newone){
            res.status(201).send({message:"Data Created",data:newone})
        }
        else{
            res.status(404).send({message:"Error in creating data"})
        }
    }
    catch(e){
        res.status(500).send({message:`Error ${e}`})
    }

}


const getall=async(req,res)=>{
    try{
        const data1=await book.find({})
        if(data1.length<0){
            res.status(500).send({message:`Error`})
        }
        res.status(200).send({message:`done`,data:data1})
    }
    catch(e){
        res.status(500).send({message:`Error ${e}`})
    }

}

const getbyid=async(req,res)=>{
    try{
        const reqid=req.params.id
        console.log(reqid)
        const newone=await book.findOne({Userid:reqid})

        if(!newone){
            res.status(404).send({message:"There is no id"})
        }
        else{
            res.status(200).send({message:`data finded`,data:newone})
        }

    }
    catch(e){
        res.status(500).send({message:`error in ${e}`})
    }
}


const updatebyid=async(req,res)=>{
    try{

        const reqid= req.params.id
        const updatedata=req.body
        const updateone=await book.findOneAndUpdate({Userid:reqid},updatedata,{new:true})

        if(!updateone){
            res.status(500).send({message:`Error int found data`})   
        }
        else{
            res.status(200).send({message:"Data updated",data:updateone})
        }

    }
    catch(e){
        res.status(500).send({message:`Error ${e}`})

    }
}




const deletebyid=async(req,res)=>{
    try{

        const reqid= req.params.id
        const updateone=await book.findOneAndDelete({Userid:reqid})

        if(!updateone){
            res.status(500).send({message:`Error int found deleting data`})   
        }
        else{
            res.status(200).send({message:"Data deleted",data:updateone})
        }

    }
    catch(e){
        res.status(500).send({message:`Error ${e}`})
    }
}

module.exports={additem,getall,getbyid,updatebyid,deletebyid}