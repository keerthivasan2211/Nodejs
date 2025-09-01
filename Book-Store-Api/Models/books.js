const mongoose=require("mongoose")

const bookSchema=new mongoose.Schema({
    bookid:{type:Number,required:true,unique:true},
    title:{
        type:String,required:[true,"Book name is mandontary"],
        trim:true,maxlength:[100,"Book name cannot be more than 100"]
    },
    Author:{
        type:String,
        required:[true,"Author name is must"],
        trim:true,
        maxlength:[100,"Author name length is 100"]
    },
    year:{
        type:Number,
        min:[1000,"year cannot be less than 1000"],
        max:[new Date().getFullYear()],
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now()

    }

})


module.exports=mongoose.model('Book',bookSchema)