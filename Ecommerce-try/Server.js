const express=require("express")
const db=require("./DataBase/db")
require('dotenv').config()
const app=express()
const Eco=require("./Routes/EcoRoutes")
port=process.env.PORT||5000

db()
app.use(express.json())
app.use("/api/eco/",Eco)


app.listen(port,()=>{
    console.log(`Server Running in the Port ${port}`)
})