import { findAllProducts, createProduct, getProductById, deleteProductById, updateProductById } from '../repositories/productRepository.js';
import type { CreateProductData } from '../validators/productSchema.js';



export const getAllProducts = (limit: number, offset: number, sortBy: string, order: string, minPrice: number, maxPrice: number, search?: string | undefined) => {
  return findAllProducts(limit, offset, sortBy, order, minPrice, maxPrice, search);
};

export const createNewProduct = (productData: CreateProductData) => {
  return createProduct(productData);
};

export const getMSingleProductById = (id: string) => {
  return getProductById(id);
} 

export const deleteSingleProductById = (id: string) => {
  return deleteProductById(id);
}

export const updateSingleProductById = (id: string, productData: Partial<CreateProductData>) => {
  return updateProductById(id, productData);
}