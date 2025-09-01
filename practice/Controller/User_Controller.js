const user=require("../Models/User_Models")
const bycrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const register=async(req,res)=>{
    try{
        const{username,email,role,password}=req.body;


        const finduser=await user.findOne({Name:username})
        if((finduser)){
            return res.status(400).send({message:"User already Exsits!!!"})
        }
        const findemail=await user.findOne({email:email})

        if(findemail){
            return res.status(400).send({message:"User already Exsits!!!"})
        }

        const gensalt=await bycrypt.genSalt(10)
        const hashedpassword=await bycrypt.hash(password,gensalt)

        const newuser= new user({
            Name:username,
            email:email,
            role,
            password:hashedpassword
        })

        await newuser.save()
        res.status(201).send({message:"User is created"})


    }
    catch(err){
        console.log(err)
        return res.status(500).send({message:"Error in creting value"})

    }
}


const login=async(req,res)=>{
    try{
        const {username,password}=req.body
        console.log(req.body)
        const finduser = await user.findOne({Name:username})
    
        if(!finduser){
            return res.status(400).json({success:false,message:"Username does not exists"})
        }
       

        const verfiypassword=bycrypt.compare(password,finduser.password)
        if(!verfiypassword){
            return res.status(400).status({message:"Incoorect password"})
        }
        const accesstoken=jwt.sign({
            _id:finduser.id,
            Name:finduser.Name,
            role:finduser.role,
            email:finduser.email},process.env.JWT,{expiresIn:'15m'})

        return res.status(200).send({message:"user logged in",accesstoken})

    }
    catch(err){
        return res.status(400).send({success:false,message:"Error in login!! train again later!!!"})
    }
}

module.exports={register,login}

