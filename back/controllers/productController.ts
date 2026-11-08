import type { Request, Response, NextFunction } from 'express';
import {
  getAllProducts,
  createNewProduct,
  getMSingleProductById,
  deleteSingleProductById,
  updateSingleProductById,
} from '../services/productService.js';

export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { page, limit, offset, sortBy, order, maxPrice, minPrice, search } = res.locals.pagination;
    const { count, rows: products } = await getAllProducts(limit, offset, sortBy, order, minPrice, maxPrice, search);

    res.status(200).json({
      message: 'Products fetched successfully',
      data: products,
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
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
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const product = await getMSingleProductById(id);
    if (!product) {
      res.status(404).json({
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      message: 'Product found successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProductById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const deletedCount = await deleteSingleProductById(id);

    if (deletedCount === 0) {
      res.status(404).json({
        message: 'Product not found',
      });
      return;
    }

    res.status(204).json({
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const updateProductById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    const updatedProduct = await updateSingleProductById(id, { name, price });

    if (!updatedProduct) {
      res.status(404).json({
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      message: 'Product updated successfully',
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};
