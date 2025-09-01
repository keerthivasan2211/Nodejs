const express = require("express")
require('dotenv').config()
const connectDB=require("./Database/db")
const Bookrouter=require("./Router/Book-Router")

const app=express()

app.use(express.json())
connectDB()

const port =process.env.PORT||5000

app.use("/api/book",Bookrouter)

app.listen(port,()=>{
    console.log(`Server Runing in the port ${port}`)
})

