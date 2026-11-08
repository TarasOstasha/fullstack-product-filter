import { useEffect, useState } from 'react';
import { getProducts } from '../../api/productsApi';
import type { Product } from '../../types/product';
import { useDebouncedValue } from '@mantine/hooks';
import styles from './ProductList.module.scss';
import axios from 'axios';
import { Pagination } from '@mantine/core';
import { RangeSlider } from '@mantine/core';
import { Image } from '@mantine/core';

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

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await getProducts(
          debouncedSearch,
          page,
          appliedPriceRange[0],
          appliedPriceRange[1],
          controller.signal,
        );

        setProducts(response.data);
        setTotalPages(response.pagination.totalPages);
      } catch (error) {
        if (axios.isCancel(error)) return;
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [debouncedSearch, page, appliedPriceRange]);

  console.log(products);

  return (
    <Container>
      <TextInput
        placeholder="Search products..."
        value={search}
        onChange={(event) => {
          setSearch(event.currentTarget.value);
          setPage(1);
        }}
        mb="lg"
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
            <Text c="dimmed">
              ${product.price}
            </Text>
          </Card>
        ))}
      </SimpleGrid>
      <Pagination total={totalPages} value={page} onChange={setPage} mt="xl" />
    </Container>
  );
};
