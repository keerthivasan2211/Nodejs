const mongoose = require("mongoose")

const UserSchema=new mongoose.Schema({
    Name:{
        type:String,
        minlength:[3,"Name must be greater than 3"],
        maxlength:[100,"Not more than 100"]
    },
    Userid:{
        type:Number,
        required:true,
        unique:true
    },
    Productname:[{
        type:String,
        minlength:[3,"product must be greater than 3"],
        maxlength:[100,"Not more than 100"]
    }],
    createdAt:{
        type:Date,
        default:Date.now
    }
})

const Myname=new mongoose.model('newuser',UserSchema)

module.exports=Myname