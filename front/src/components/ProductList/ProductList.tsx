import { useEffect, useState } from 'react';
import { useDebouncedValue } from '@mantine/hooks';
import styles from './ProductList.module.scss';
import { SearchBar } from '../SearchBar/SearchBar';
import { ProductFilters } from '../ProductFilters/ProductFilters';
import {
  setSearch,
  setPage,
  setSortBy,
  setAppliedPriceRange,
} from '../../store/slices/filterSlice';

import { Container, Text, Pagination, Loader, Alert } from '@mantine/core';
import { ProductGrid } from '../ProductGrid/ProductGrid';
import { fetchProducts } from '../../store/slices/productsSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export const ProductList = () => {
  const search = useAppSelector((state) => state.filters.search);
  const page = useAppSelector((state) => state.filters.page);
  const sortBy = useAppSelector((state) => state.filters.sortBy);
  const appliedPriceRange = useAppSelector(
    (state) => state.filters.appliedPriceRange,
  );
  const dispatch = useAppDispatch();
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [priceRange, setPriceRange] =
    useState<[number, number]>(appliedPriceRange);
  const [sortField, sortOrder] = sortBy.split(':');
  const products = useAppSelector((state) => state.products.products);
  const totalPages = useAppSelector((state) => state.products.totalPages);
  const loading = useAppSelector((state) => state.products.loading);
  const error = useAppSelector((state) => state.products.error);

  useEffect(() => {
    const promise = dispatch(
      fetchProducts({
        search: debouncedSearch,
        page,
        minPrice: appliedPriceRange[0],
        maxPrice: appliedPriceRange[1],
        sortBy: sortField,
        order: sortOrder,
      }),
    );

    return () => {
      promise.abort();
    };
  }, [
    dispatch,
    debouncedSearch,
    page,
    appliedPriceRange,
    sortField,
    sortOrder,
  ]);

  console.log(products);

  return (
    <Container>
      {!loading && !error && products.length === 0 && (
        <Text c="dimmed" ta="center" mt="xl">
          No products found. Try adjusting your filters.
        </Text>
      )}
      {error && (
        <Alert color="red" title="Something went wrong">
          {error}
        </Alert>
      )}
      {loading && <Loader />}
      <SearchBar
        value={search}
        onChange={(value) => {
          dispatch(setSearch(value));
        }}
      />

      <ProductFilters
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        onPriceRangeChangeEnd={(value) => dispatch(setAppliedPriceRange(value))}
        sortBy={sortBy}
        onSortByChange={(value) => dispatch(setSortBy(value))}
      />
      <ProductGrid products={products} />
      <Pagination
        total={totalPages}
        value={page}
        onChange={(value) => dispatch(setPage(value))}
        mt="xl"
      />
    </Container>
  );
};
