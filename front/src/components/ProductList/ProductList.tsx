import { useEffect, useState } from 'react';
import { getProducts } from '../../api/productsApi';
import type { Product } from '../../types/product';
import { useDebouncedValue } from '@mantine/hooks';
import styles from './ProductList.module.scss';
import axios from 'axios';
  import { Pagination } from '@mantine/core';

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


  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        const response = await getProducts(
          debouncedSearch,
          page,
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
  }, [debouncedSearch, page]);

  console.log(products);

  return (
    <Container>
      <TextInput
        placeholder="Search products..."
        value={search}
        onChange={(event) => setSearch(event.currentTarget.value)}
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
            <Text>{product.name}</Text>
            <Text>{product.price}</Text>
          </Card>
        ))}
      </SimpleGrid>
      <Pagination total={totalPages} value={page} onChange={setPage} mt="xl" />
    </Container>
  );
};
