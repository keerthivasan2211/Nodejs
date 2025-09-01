const {ApolloServer}=require('@apollo/server')
const {startStandaloneServer}=require('@apollo/server/standalone')
const typeDefs=require('./graphql/Schema')
const resolvers=require('./graphql/Resolvers')
const connectdb=require("./DB/db")

async function startServer(){
    connectdb()
    const server=new ApolloServer({
        typeDefs,
        resolvers
    })
    const {url}=await startStandaloneServer(server,{
        listen:{port:4000}
    });
    console.log(`Server ready at : ${url}`)
}

startServer()
