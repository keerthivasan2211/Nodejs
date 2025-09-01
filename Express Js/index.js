const express = require("express")

const app = express()

app.get("/",(req,res)=>{
    res.send("hello")
})

app.get("/home",(req,res)=>{
    res.send("Home Page")
})


const port=4000
app.listen(port,()=>{
    console.log(`Server listening on${port}`)
})