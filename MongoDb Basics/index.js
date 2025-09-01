    const express= require("express")
    const mongoose=require("mongoose")

    mongoose.connect("mongodb://localhost:27017/customerDB")

    const app=express()


    const userSchema=new mongoose.Schema({
        Name:String,
        age:{type:Number,unique:true,required:true},
        createdAt:{type:Date,default:Date.now}
    })

    const User=mongoose.model('user',userSchema)

    console.log(User)

    async function queries(){

        try{
            //create-------------------------
            // const newUser=await User.create({
            //     Name:"Manikandan",
            //     age:22,

            // })
            
            // console.log("Create User",newUser)


            //listall----------------
            // const listall=await User.find({})

            // console.log(listall)

            //list by particular id-----------------------------

            // const findoneid=await User.findById("67eb91bef5d8a2ecee28daff")
            // console.log(findoneid)

            //list by particular field------------------------------
            // const finditem=await User.find({Name:"keerthi"})
            // console.log(finditem)


            //list the count---------

            // const counted= await User.countDocuments({})

            // console.log("Counted",counted)


            //last created id return-------------------

            // const lastcreatedid=await User.find(newUser._id)

            // console.log("last created id",lastcreatedid)


            //list selected fields 

            // const data =await User.find().select('Name age -_id')
            
            // console.log(data)

            //Deleted-----------------------

            // const delete1 =await User.findOneAndDelete({Name:"Manikandan"}) 

            // console.log("Deleted Item",delete1)

            //Limited Selection ----------------

            // const limited=await User.find().limit(5).skip(1)

            // console.log(limited)


            //Update User
            const update=User.findByIdAndUpdate({
                $set:{age:22}
            },{new:True})

            console.log(update)


        }
        catch(e){
            console.log("erroe",e)
        }
        finally{
            mongoose.connection.close()
        }

    }
queries()




    port=5000
    app.listen(port,()=>{
        console.log(`Server Running in the Port ${port}`)
    })