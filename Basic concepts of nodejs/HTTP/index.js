const http=require("http")

const server=http.createServer((req,res)=>{
    console.log(req)
    console.log(req.url)
    u=req.url
    if(u=="/vasan")
    {
    res.writeHead(200,{"content-type":"text/plain"})

    res.end("Keerthivasan")
    }
    else if(u=="/mani"){
        res.writeHead(200,{"content-type":"text/plain"})
        res.end("Manikandan")

    }
})

const port=3000

server.listen(port,()=>{
    console.log("Server listening to the port ${port}")
})