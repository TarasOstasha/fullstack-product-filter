import { useEffect } from 'react';
import { useDebouncedValue } from '@mantine/hooks';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts } from '../store/slices/productsSlice';

export const useProducts = () => {
  const products = useAppSelector((state) => state.products.products);
  const totalPages = useAppSelector((state) => state.products.totalPages);
  const loading = useAppSelector((state) => state.products.loading);
  const error = useAppSelector((state) => state.products.error);
  const search = useAppSelector((state) => state.filters.search);
  const page = useAppSelector((state) => state.filters.page);
  const sortBy = useAppSelector((state) => state.filters.sortBy);
  const appliedPriceRange = useAppSelector(
    (state) => state.filters.appliedPriceRange,
  );

  const dispatch = useAppDispatch();
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [sortField, sortOrder] = sortBy.split(':');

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
  };
};
