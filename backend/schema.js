export const typeDefs = /* GraphQL */ `
  type Product {
    id: ID!
    name: String!
    stock: Int!
    price: Int!
  }

  type Query {
    products: [Product!]!
  }

  type Mutation {
    addProduct(name: String!, stock: Int!, price: Int!): Product!
    updateProduct(id: ID!, name: String!, stock: Int!, price: Int!): Product!
    deleteProduct(id: ID!): ID!
  }
`;