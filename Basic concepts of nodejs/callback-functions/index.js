const fs=require("fs")
const path =require("path")

filepath=path.join(__dirname,"input.txt")
fs.writeFile(filepath,"Tamilan kadai",(err)=>{
    if(err){
        console.log(err)
        return;
    }

    fs.readFile(filepath,"utf-8",(err,data)=>{
        
        if(err){
            console.log(err)
            return
        }
    
        const modifydata=data.toUpperCase()
      
    
      
        fs.appendFile(filepath,modifydata,(err)=>{
            if(err){
                console.log(err)
                return 
            }
            fs.readFile(filepath,"utf-8",(err,data)=>{
                if(err){
                    console.log(err)
                    return
                }
                console.log(data)
            })
        })

    })
})
