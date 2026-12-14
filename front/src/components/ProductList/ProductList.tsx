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
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useProducts } from '../../hooks/useProducts';

export const ProductList = () => {

  const {
    search,
    page,
    sortBy,
    appliedPriceRange,
    products,
    totalPages,
    loading,
    error,
  } = useProducts();

  const dispatch = useAppDispatch();
  const [priceRange, setPriceRange] = useState<[number, number]>(appliedPriceRange);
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
