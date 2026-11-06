import type { Request, Response, NextFunction } from 'express';
import { getAllProducts, createNewProduct, getMSingleProductById } from '../services/productService.js';

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await getAllProducts();

    res.status(200).json({
      message: 'Products endpoint is working',
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (
  req: Request, 
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, price } = req.body;
    const product = await createNewProduct({ name, price });

    res.status(201).json({
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response, 
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await getMSingleProductById(id);

    res.status(200).json({
      message: 'Product found successfully',
      data: product
    });
  } catch (error) {
    next(error);
  } 
}