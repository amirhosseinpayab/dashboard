import { gql } from "@apollo/client";

export const ADD_PRODUCT = gql`
  mutation AddProduct($name: String!, $stock: Int!, $price: Int!) {
    addProduct(name: $name, stock: $stock, price: $price) {
      id
      name
      stock
      price
    }
  }
`;

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($id: ID!, $name: String!, $stock: Int!, $price: Int!) {
    updateProduct(id: $id, name: $name, stock: $stock, price: $price) {
      id
      name
      stock
      price
    }
  }
`;

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;