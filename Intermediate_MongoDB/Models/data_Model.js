const mongoose=require("mongoose")

const DB=mongoose.Schema({
    Category:String,
    inStock:Boolean,
    Cost:Number,
    Spare:[String]

},{timestamps:true})

module.exports=mongoose.model("Data",DB);
