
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

export const getProducts = async (): Promise<ProductsResponse> => {
  const response = await httpClient.get<ProductsResponse>('/products');
  return response.data;
};