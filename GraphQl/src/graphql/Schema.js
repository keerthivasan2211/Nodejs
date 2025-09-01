const {gql}= require("graphql-tag")

const typeDefs=gql`
type Product{
id:ID!
title:String!
category:String!
instock:Boolean!
price:String!
}


type Query{
products:[Product!]!
product(title: String!):Product                
  }
 
  type Mutation {
  createProduct(
  id:ID!
  title:String!
  category:String!
  price:Float!
  instock:Boolean!

  ):Product
  deleteproduct(id:ID!):Boolean
  updateproduct(
  id:ID!
  title:String
category:String
instock:Boolean
price:String):Product
  }
  `


  module.exports=typeDefs