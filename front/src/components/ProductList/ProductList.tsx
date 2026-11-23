import { useEffect, useState } from 'react';
import { getProducts } from '../../api/productsApi';
import type { Product } from '../../types/product';
import { useDebouncedValue } from '@mantine/hooks';
import styles from './ProductList.module.scss';
import axios from 'axios';
import { Pagination } from '@mantine/core';
import { RangeSlider } from '@mantine/core';
import { Image } from '@mantine/core';
import { Select } from '@mantine/core';
import { Loader } from '@mantine/core';
import { Alert } from '@mantine/core';
import { SearchBar } from '../SearchBar/SearchBar';

import {
  Container,
  SimpleGrid,
  Card,
  Text,
  Title,
  TextInput,
} from '@mantine/core';

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [debouncedSearch] = useDebouncedValue(search, 400);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([10, 5000]);
  const [appliedPriceRange, setAppliedPriceRange] = useState<[number, number]>([
    10, 5000,
  ]);
  const [sortBy, setSortBy] = useState('createdAt:desc');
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
      {/* <TextInput
        placeholder="Search products..."
        value={search}
        onChange={(event) => {
          setSearch(event.currentTarget.value);
          setPage(1);
        }}
        mb="lg"
      /> */}
      <SearchBar
        value={search}
        onChange={(value) => {  
          setSearch(value);
          setPage(1);
        }}
      />  
      <RangeSlider
        min={10}
        max={5000}
        step={10}
        value={priceRange}
        onChange={setPriceRange}
        onChangeEnd={(value) => {
          setAppliedPriceRange(value);
          setPage(1);
        }}
        minRange={0}
        mb="xl"
      />
      <Select
        label="Sort products"
        data={[
          { value: 'createdAt:desc', label: 'Newest first' },
          { value: 'price:asc', label: 'Price: Low to High' },
          { value: 'price:desc', label: 'Price: High to Low' },
          { value: 'name:asc', label: 'Name: A to Z' },
        ]}
        value={sortBy}
        onChange={(value) => {
          if (value) {
            setSortBy(value);
            setPage(1);
          }
        }}
        mb="lg"
      />
      <Title order={1} c="dark" mb="lg">
        Products
      </Title>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="md">
        {products.map((product) => (
          <Card
            key={product.id}
            shadow="sm"
            padding="lg"
            radius="md"
            withBorder
          >
            <Card.Section>
              <Image
                src={product.image_url}
                alt={product.name}
                h={180}
                fit="cover"
              />
            </Card.Section>
            <Text mt="md">{product.name}</Text>
            <Text c="dimmed">${product.price}</Text>
          </Card>
        ))}
      </SimpleGrid>
      <Pagination total={totalPages} value={page} onChange={setPage} mt="xl" />
    </Container>
  );
};
