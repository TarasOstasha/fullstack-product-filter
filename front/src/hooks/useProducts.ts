import { useEffect } from 'react';
import { useDebouncedValue } from '@mantine/hooks';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/slices/productsSlice';
import {
  selectSearch,
  selectPage,
  selectSortBy,
  selectAppliedPriceRange,
} from '../store/selectors/filterSelectors';
import { useState, useCallback } from 'react';


import {
  selectProducts,
  selectTotalPages,
  selectLoading,
  selectError,
  selectAveragePrice
} from '../store/selectors/productSelectors';



export const useProducts = () => {
  const products = useAppSelector(selectProducts);
  const totalPages = useAppSelector(selectTotalPages);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  const search = useAppSelector(selectSearch);
  const page = useAppSelector(selectPage);
  const sortBy = useAppSelector(selectSortBy);
  const appliedPriceRange = useAppSelector(selectAppliedPriceRange);

  const dispatch = useAppDispatch();
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [sortField, sortOrder] = sortBy.split(':');

  const averagePrice = useAppSelector(selectAveragePrice);

  useEffect(() => {
    const promise = dispatch(
      fetchProducts({
        search: debouncedSearch,
        page,
        sortBy: sortField,
        order: sortOrder,
        minPrice: appliedPriceRange[0],
        maxPrice: appliedPriceRange[1],
      }),
    );

    return () => {
      promise.abort();
    };
  }, [
    dispatch,
    debouncedSearch,
    page,
    sortField,
    sortOrder,
    appliedPriceRange,
  ]);

  return {
    search,
    page,
    sortBy,
    appliedPriceRange,
    products,
    totalPages,
    loading,
    error,
    averagePrice
  };
};
