const mongoose = require("mongoose")
require("dotenv").config()

const connectDB=async()=>{
try{
    mongoose.connect(process.env.MONGODB)
    console.log("DD Connected Successfully")
}
catch(error){
    console.log(`Error is ${error}`)
    process.exit(1)
}
}

module.exports=connectDB