const mongoose = require("mongoose")
require("dotenv").config()

const dburl=process.env.URL
const connectDb=async()=>{
    try{
        await mongoose.connect(dburl)
        console.log("Mongo DB connected")

    }
    catch(err){
        console,log(err)
        process.exit(0)
    }
}

module.exports=connectDb