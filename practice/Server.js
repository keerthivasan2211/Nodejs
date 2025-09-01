const express= require("express")
require("dotenv").config()
const connectDb=require("./Database/Db_config")
const router=require("./Routes/User_Route")
const welcome=require("./Routes/Welcome_Route")

const app=express()

app.use(express.json())

app.use("/api/user",router)
app.use("/api/Home",welcome)





const PORT=process.env.PORT



connectDb()



app.listen(PORT,()=>{
    console.log(`Server listeing to the ${PORT}`)
})