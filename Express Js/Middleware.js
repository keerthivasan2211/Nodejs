const express = require("express")

const app=express()

const middle=(req,res,next)=>{
    const data1 = new Date().toISOString();
    console.log(`${data1} is used ${req.method} on ${req.url}`)
    next()
}

app.get("/",middle,(req,res)=>{
    res.send("first")
})


app.get("/home",middle,(req,res)=>{
    res.send("home")
})

app

port=1000
app.listen(port,()=>{
    console.log(`Server listing to the ${port}`)
})