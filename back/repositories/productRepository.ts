import Product from '../models/Product.js';
import type { CreateProductData } from '../validators/productSchema.js';
import { Op } from 'sequelize';

export const findAllProducts = async (
  limit: number,
  offset: number,
  sortBy: string,
  order: string,
  minPrice?: number,
  maxPrice?: number,
  search?: string,
) => {
  return await Product.findAndCountAll({
    limit,
    offset,
    where: {
      ...(search && {
        name: {
          [Op.iLike]: `%${search}%`,
        },
      }),
      ...((minPrice !== undefined || maxPrice !== undefined) && {
        price: {
          ...(minPrice !== undefined && { [Op.gte]: minPrice }),
          ...(maxPrice !== undefined && { [Op.lte]: maxPrice }),
        },
      }),
    },
    order: [
      [sortBy, order.toUpperCase()],
      ['id', 'ASC'],
    ],
  });
};

export const createProduct = async (productData: CreateProductData) => {
  return await Product.create(productData);
};

export const getProductById = async (id: string) => {
  return await Product.findByPk(id);
};

export const deleteProductById = async (id: string) => {
  return await Product.destroy({
    where: { id },
  });
};

export const updateProductById = async (
  id: string,
  productData: Partial<CreateProductData>,
) => {
  const product = await Product.findByPk(id);
  if (!product) {
    return null;
  }

  return await product.update(productData);
};
