const mongoose=require("mongoose")

const UserSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        trim:true,
        required:true
    },
    email:{
        type:String,
        lowercase:true,
        required:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    role:{
        type:String,
        enum:['admin','manager'] ,
        default:'admin',required:true
    }
})

const User=mongoose.model('User',UserSchema)


module.exports=User 