const express = require("express")


const app=express()
port=2000
app.listen(port,()=>{
    console.log(`Server listen to the port ${port}`)
})