import { findAllProducts, createProduct } from '../repositories/productRepository.js';
import type { CreateProductData } from '../validators/productSchema.js';



export const getAllProducts = () => {
  return findAllProducts();
};

export const createNewProduct = (productData: CreateProductData) => {
  return createProduct(productData);
};