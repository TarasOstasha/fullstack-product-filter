import type { RootState } from '../store';
import { createSelector } from '@reduxjs/toolkit';

export const selectProducts = (state: RootState) => state.products.products;
export const selectTotalPages = (state: RootState) => state.products.totalPages;
export const selectLoading = (state: RootState) => state.products.loading;
export const selectError = (state: RootState) => state.products.error;


export const selectAveragePrice = createSelector(
  [selectProducts],
  (products) => {
    console.log('Calculating average price...');

    if (products.length === 0) return 0;

    const total = products.reduce(
      (sum, product) => sum + Number(product.price),
      0
    );

    return total / products.length;
  }
);