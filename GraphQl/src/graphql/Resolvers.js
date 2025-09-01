const products=require("../data/products")
const pro=require("../model/producr")

const resolvers={
    Query:{
        products:async()=>{
            return await pro.find({})
        },
        product:async(_,{title})=>{
            const findtitle=await pro.findOne({title})

            if(!findtitle){
                return null
            }

            return findtitle

        }
    },

    Mutation:{
        createProduct: async(_,args)=>{
            const newproduct= new pro(args);

            return await newproduct.save() 
        }
    ,
    deleteproduct:async(_,{id})=>{
        
        const deleteproductid=await pro.deleteMany({id})

      
        if (deleteproductid.deletedCount===0){
            return false
        }

        return true

        
    }
    // updateproduct:(_,{id,...updates})=>{

    //     const index= products.findIndex((product)=>product.id===id)

    //     if (index===-1){
    //         return null
    //     }

    //     const updateproduct={
    //         ...products[index],...updates
    //     }

    //     products[index]=updateproduct

    //     return updateproduct

    // }

}
}



module.exports=resolvers