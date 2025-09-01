
const express=require("express")
const http=require("http")
const socketio=require("socket.io")

const app=express()

const server= http.createServer(app)

const io= socketio(server)

app.use(express.static('public'))

const users=new Set()

io.on("connection",(socket)=>{
    console.log("A user is connected ")

    socket.on('join',(userName)=>{
        users.add(userName)
        socket.userName=userName
        io.emit('usersJoined',userName)

        io.emit("userList",Array.from(users))
    })

    socket.on("chatMessage",(message)=>{
        io.emit("chatMessage",message)
           
    })

    socket.on("disconnect",()=>{
        console.log(`An User is disconnected`)
        users.forEach(user=>{
            if (user===socket.userName){
                users.delete(user)

                io.emit('userLeft',user)

                io.emit("userList",Array.from(users))
            }
        })
    })

  
})


const PORT=1000

server.listen(PORT,()=>{
    console.log("Server listening to the port or http://localhost:1000")
})
