"use client";

import { useQuery, useMutation } from "@apollo/client";
import { GET_PRODUCTS } from "@/graphql/queries";
import {
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
} from "@/graphql/mutations";

export function useProducts() {
  const { data, loading } = useQuery(GET_PRODUCTS);

  const [addProduct] = useMutation(ADD_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const [updateProduct] = useMutation(UPDATE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const [deleteProduct] = useMutation(DELETE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  return {
    products: data?.products ?? [],
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}