const express = require("express")
const path= require("path")

const app=express()

app.set("view engine","ejs")

app.set("views",path.join(__dirname,"views"))


const products=[
    {
        no:1,
        item:"vasan"
    },
    {
        no:2,
        item:"vasan"
    }
]
app.get("/",(req,res)=>{
    res.render("Home",{title:"Home",products:products})
})

port=5000

app.listen(port,()=>{
    console.log(`App listening to the port ${port}`)
})