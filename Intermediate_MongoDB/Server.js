const express = require("express")
const mongoose=require("mongoose")
require("dotenv").config()
const app=express()
const datarouter=require("./routes/data_route")
const bookrouter=require("./routes/Books")
const PORT=process.env.PORT || 3000

mongoose.connect("mongodb://localhost:27017/Aimodel")
.then(()=>console.log("Mongoose connected"))
.catch((e)=>console.log(e))


app.use(express.json())

app.use("/api/data",datarouter)
app.use("/api/book",bookrouter)
app.listen(PORT,()=>{
    console.log(`Server listening to the ${PORT}`)
})

