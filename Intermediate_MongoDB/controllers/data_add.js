const data=require("../Models/data_Model")
const adddata=async(req,res)=>{
    try{
        const {Category,instock,Cost,Spare}=req.body;
        const newuser=await data.create(
            {
                Category,
                instock,
                Cost,
                Spare

            }
        )

        return res.status(201).json({message:"Data Created",data:newuser})

    }
    catch(e){
        return res.status(400).json({
            success:false,
            message:"Error in adding data"
        })
    }
}

const filterdata=async(req,res)=>{
    try{
        const result=await data.aggregate([{
            $match:{
                Cost:{$gt:2750}
            }},{
            $group:{
                _id:"$Category",
                total:{$sum:"$Cost"},
                Average:{$avg:"$Cost"},
                Count:{$sum:1}
            }}
        ])
        
        return res.status(200).json({message:"Filtered data",data:result,length:result.length})

    }
    catch(e){
        console.log(e)
        res.status(400).json({message:"Error in adding data"})
    }
}


const getitems=async(req,res)=>{
    try{

        const result=await data.aggregate([
            {
                    $group:{
                    _id:"$Category",

                    total:{$sum:"$Cost"},
                    Average:{$avg:"$Cost"},
                    Maxprice:{$max:"$Cost"},
                    Minprice:{$min:"$Cost"},
                    
                }},{
                    $project:{
                        _id:1,
                        total:1,
                        Average:1,
                        Maxprice:1,
                        Minprice:1,
                        Diffence:{$subtract:["$Maxprice","$Minprice"]},


                    }
                },{$limit:5},{$sort:{Diffence:1}}
        ])

return res.status(200).json({message:"Filtered data",data:result,length:result.length})

    }
    catch(e){
        console.log(e)
        res.status(400).json({message:"Error in getting data"})
    }
}

module.exports={adddata,filterdata,getitems}