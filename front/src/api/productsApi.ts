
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

export const getProducts = async (
  search: string,
  page: number,
  minPrice: number,
  maxPrice: number,
  signal?: AbortSignal
): Promise<ProductsResponse> => {
  const response = await httpClient.get<ProductsResponse>('/products', {
    params: {
      search,
      page,
      limit: 12,
      minPrice,
      maxPrice,
    },
    signal,
  });

  return response.data;
};

