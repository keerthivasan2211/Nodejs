const mongoose=require("mongoose")
const UserSchema=new mongoose.Schema({
    Name:{
        type:String,
        required:true,
        trim:true,
        unqiue:true
    },
    role:{
        type:String,
        default:"worker",
        enum:["admin","worker"],
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unqiue:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    }
})

const User=mongoose.model('User',UserSchema)

module.exports=User