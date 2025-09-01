const mongoose=require("mongoose")

const Book=mongoose.Schema({
    title:{
        type:String
    },
    pages:{
        type:Number
    },
    author:{
        type:mongoose.Schema.ObjectId,
        ref:"Author"
    }
})

module.exports=mongoose.model("books",Book)