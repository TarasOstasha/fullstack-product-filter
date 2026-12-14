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
import { useCallback } from 'react';
import { useMemo } from 'react';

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
    averagePrice,
  } = useProducts();

  const dispatch = useAppDispatch();
  const [priceRange, setPriceRange] =
    useState<[number, number]>(appliedPriceRange);

  const handleSearchChange = useCallback(
    (value: string) => {
      dispatch(setSearch(value));
    },
    [dispatch],
  );

  const handlePriceRangeChangeEnd = useCallback(
    (value: [number, number]) => {
      dispatch(setAppliedPriceRange(value));
    },
    [dispatch],
  );

  const handleSortByChange = useCallback(
    (value: string) => {
      dispatch(setSortBy(value));
    },
    [dispatch],
  );

  const minPrice = useMemo(() => {
    console.log('Calculating min price...');

    return products.length > 0
      ? Math.min(...products.map((product) => Number(product.price)))
      : 0;
  }, [products]);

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
      <SearchBar value={search} onChange={handleSearchChange} />

      <ProductFilters
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        onPriceRangeChangeEnd={handlePriceRangeChangeEnd}
        sortBy={sortBy}
        onSortByChange={handleSortByChange}
      />
      <Text size="sm" c="dimmed">
        Average page price: ${averagePrice.toFixed(2)}
      </Text>
      <Text size="sm" c="dimmed">
        Minimum page price: ${minPrice.toFixed(2)}
      </Text>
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
