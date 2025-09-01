const mongoose = require("mongoose")


const product=new mongoose.Schema({
    title:{
        type:String,required:true
    },
    id:{
        type:Number,required:true,unique:true
    },
    price:{
        type:Number,required:true
    },
    category:{
        type:String,required:true
    },
    instock:{
        type:Boolean,required:true
    }
})

module.exports=mongoose.model("productSchema",product)