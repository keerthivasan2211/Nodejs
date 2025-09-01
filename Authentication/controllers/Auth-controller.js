const User=require("../Models/User-Model")
const bcryptjs=require('bcryptjs')
const jwt=require("jsonwebtoken")
require('dotenv').config
//User registration
const register=async(req,res)=>{
    try{
        const {username,password,email,role}=req.body
        const exisitingUser= await User.findOne({$or:[{email},{username}]})
        if(exisitingUser){
            return (res.status(400).send({message:"User Already Exists"}))
        }

    const salt=await bcryptjs.genSalt(10)
    const hashpassword=await bcryptjs.hash(password,salt)

    console.log(password,hashpassword)

    const newuser=new User({
       username,
       email,
       password:hashpassword,
       role 
    })

    await newuser.save()

    res.status(201).json({success:true,message:"User is created"})




    }
    catch(e){
        res.status(500).json({message:`Error ${e}`,success:false})
    }
}


//login 

const login=async(req,res)=>{
    try{
        console.log(req)

        const {username,password}=req.body
    

        const existuser= await User.findOne({username})
        
        const match= await bcryptjs.compare(password,existuser.password)

      

        if(!existuser){
            return res.status(400).send({message:"user does not exists"})
        }
        console.log(match)
        if(!match){
            return res.status(400).send({messsage:"incorrect password"})
        }

        const accesstoken=jwt.sign({
            userid:existuser._id,
            username:existuser.username,
            email:existuser.email,
            role:existuser.role
        },process.env.JWT,{
            expiresIn:"15m"
        })
        console.log(accesstoken)
        return res.status(200).json({
            message:"User logged in",
            success:true,
            accesstoken
        })

    }
    catch(e){
        res.status(500).json({message:`Error ${e}`,success:false})
    }
}


const changepassword=async(req,res)=>{
    try{
        const userid=req.userinfo.userid;

        const {oldpassword,newpassword}=req.body

        const finduser=await User.findOne({_id:userid})

       
        if(!finduser){
            return res.status(400).json({message:"User not found"})

        }
        console.log(oldpassword,finduser.password)

        const verfiyuser=await bcryptjs.compare(oldpassword,finduser.password)

        console.log(verfiyuser)

        if(!verfiyuser){
            return res.status(400).json({message:"Invalid password !!!"})
        }

        const salt=await bcryptjs.genSalt(10)

        const hashpassword=await bcryptjs.hash(newpassword,salt)



        finduser.password=hashpassword;

        await finduser.save()

        return res.status(201).json({message:"User is saveed"})


    }
    catch(e){
        res.status(500).json({message:"Error in changing password",data:e})
    }
}


module.exports={
    register,login,changepassword
}