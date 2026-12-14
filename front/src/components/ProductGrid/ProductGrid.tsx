import {
  SimpleGrid,
  Card,
  Text,
  Title,
  Image,
} from '@mantine/core';
import type { Product } from '../../types/product';
import { memo } from 'react';

export interface ProductGridProps {
  products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = memo(({ products }: ProductGridProps) => {
  console.count('ProductGrid render');
  return (
    <>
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
    </>
  );
});
