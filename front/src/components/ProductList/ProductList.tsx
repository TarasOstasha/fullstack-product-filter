import { useEffect, useState } from 'react';
import { getProducts } from '../../api/productsApi';
import type { Product } from '../../types/product';
import { useDebouncedValue } from '@mantine/hooks';
import styles from './ProductList.module.scss';
import axios from 'axios';
import { SearchBar } from '../SearchBar/SearchBar';
import { ProductFilters } from '../ProductFilters/ProductFilters';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import {
  setSearch,
  setPage,
  setSortBy,
  setAppliedPriceRange,
} from '../../store/slices/filterSlice';

import {
  Container,
  SimpleGrid,
  Card,
  Text,
  Title,
  TextInput,
  Pagination,
  Image,
  Loader,
  Alert,
} from '@mantine/core';
import { ProductGrid } from '../ProductGrid/ProductGrid';

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const search = useSelector((state: RootState) => state.filters.search);
  const page = useSelector((state: RootState) => state.filters.page);
  const sortBy = useSelector((state: RootState) => state.filters.sortBy);
  const appliedPriceRange = useSelector(
    (state: RootState) => state.filters.appliedPriceRange,
  );
  const dispatch = useDispatch<AppDispatch>();
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const [totalPages, setTotalPages] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([10, 5000]);
  // const [appliedPriceRange, setAppliedPriceRange] = useState<[number, number]>([
  //   10, 5000,
  // ]);

  const [sortField, sortOrder] = sortBy.split(':');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setError(null);
        setLoading(true);
        const response = await getProducts({
          search: debouncedSearch,
          page,
          minPrice: appliedPriceRange[0],
          maxPrice: appliedPriceRange[1],
          sortBy: sortField,
          order: sortOrder,
          signal: controller.signal,
        });

        setProducts(response.data);
        setTotalPages(response.pagination.totalPages);
      } catch (error) {
        if (axios.isCancel(error)) return;
        console.error('Error fetching products:', error);
        if (!controller.signal.aborted) {
          setError('Failed to load products. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [debouncedSearch, page, appliedPriceRange, sortField, sortOrder]);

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
