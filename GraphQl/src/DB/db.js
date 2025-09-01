const mongoose = require("mongoose")


const connectdb= async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/vasee")
        console.log("MongoDb is connected!!!")

    }
    catch(e){
        console.log(e)
        process.exit(1)
    }
}

module.exports=connectdb