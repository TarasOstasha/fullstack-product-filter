import Product from '../models/Product.js';
import type { CreateProductData } from '../validators/productSchema.js';



export const findAllProducts = async () => {
  return await Product.findAll();
};

export const createProduct = async (productData: CreateProductData) => {
  return await Product.create(productData);
};

export const getProductById = async (id: number) => {
  return await Product.findByPk(id);
};