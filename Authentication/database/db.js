
const mongoose =require("mongoose")
require("dotenv").config()

const uri=process.env.MONGO_URI
const connectDB=async()=>{
    try{
        await mongoose.connect(uri)
        console.log("MongoDb connected")

    }
    catch(e){
        console.log(`Error in connecting in DB ${e}`)
    }
}



module.exports=connectDB