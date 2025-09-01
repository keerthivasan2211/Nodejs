const mongoose = require("mongoose")

const Auth=mongoose.Schema({
    Name:{
        type:String,
     
    },
    bio:{
        type:String
    }

},{timestamps:true})

module.exports=mongoose.model("Author",Auth)