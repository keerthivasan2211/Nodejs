const express = require("express")

const app=express()

app.use(express.json())

const books=[
    {
        id:"1",
        name:"indian"
    },
    {
        id:"2",
        name:"tamilan"
    }
]

app.get("/",(req,res)=>{
    res.send(books)

})

app.get("/product/:id",(req,res)=>{
    const value= req.params.id
    const itemfind= books.find(book=>book.id===value)
    res.status(200).send({message:"item finded",data:itemfind})
})

app.post("/add",(req,res)=>{
    const newid =req.body.id
    const newname=req.body.name

    const newitem={
        id:newid,
        name:newname

    }
    books.push(newitem)
    res.status(200).send({message:"Created",data:newitem})
})

app.put("/edit/:id",(req,res)=>{
    const editid=req.params.id
   
    
    const findit=books.find(i=>i.id===editid)

    if(findit){

        findit.name=req.body.name

        // books.push(newitem)
        res.status(200).send({message:"Edit done"})

    }
    else{
        res.status(404).send({message:"Id not found",data:req.params.id})
    }


})


app.delete("/delete/:id", (req, res) => {
    const deleteId = req.params.id;

    // Find the index of the book with the given ID
    const index = books.findIndex(i => i.id === deleteId);

    if (index !== -1) {
        // Remove the book from the array
        const deletedBook = books.splice(index, 1);

        res.status(200).send({ message: "Book deleted successfully", deleted: deletedBook });
    } else {
        res.status(404).send({ message: "ID not found", data: deleteId });
    }
});



port=2000

app.listen(port,()=>{
    console.log(`Server Running on ${port}`)
})



