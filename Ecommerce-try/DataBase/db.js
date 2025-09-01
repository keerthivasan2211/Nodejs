const mongoose = require("mongoose")

const connectDb=async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/customerDB")
        console.log("MongoDb COnnected")
    }
    catch(e){
        console.log(e)
    }
}

module.exports=connectDb