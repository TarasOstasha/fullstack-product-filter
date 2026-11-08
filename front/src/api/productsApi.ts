import { httpClient } from './client';
import type { Product } from '../types/product';

export interface ProductsResponse {
  message: string;
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface GetProductsParams {
  search: string;
  page: number;
  minPrice: number;
  maxPrice: number;
  sortBy: string;
  order: string;
  signal?: AbortSignal;
}



export const getProducts = async ({
  search,
  page,
  minPrice,
  maxPrice,
  sortBy,
  order,
  signal,
}: GetProductsParams): Promise<ProductsResponse> => {
  const response = await httpClient.get<ProductsResponse>('/products', {
    params: {
      search,
      page,
      limit: 12,
      minPrice,
      maxPrice,
      sortBy,
      order,
    },
    signal,
  });

  return response.data;
};
