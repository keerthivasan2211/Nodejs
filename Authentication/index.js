const express=require("express")
const Authrouter=require("./routes/Auth-routes")
const Homeroute=require("./routes/Home-route")
const ImageRoute=require("./routes/image_route")
const cors = require("cors");
const app= express()

app.use(cors())
const connect=require("./database/db")

app.use(express.json())

connect()

app.use("/api/Auth",Authrouter)
app.use("/api/home",Homeroute)
app.use("/api/image",ImageRoute)



const port =process.env.PORT || 2000


app.listen(port,()=>{
    console.log(`Server listeing to the port ${port}`)
})


