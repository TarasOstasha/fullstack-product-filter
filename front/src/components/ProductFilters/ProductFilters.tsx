import { RangeSlider, Select, Stack } from '@mantine/core';
import { memo } from 'react';

interface ProductFiltersProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  onPriceRangeChangeEnd: (value: [number, number]) => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = memo(({
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortByChange,
  onPriceRangeChangeEnd,
}) => {
  const handleSortByChange = (value: string | null) => {
    if (value !== null) {
      onSortByChange(value);
    }
  };

  return (
    <Stack gap="md">
      <RangeSlider
        label={(value) => `$${value}`}
        min={10}
        max={5000}
        step={10}
        value={priceRange}
        onChange={onPriceRangeChange}
        onChangeEnd={onPriceRangeChangeEnd}
        minRange={0}
      />
      <Select
        label="Sort By"
        placeholder="Select an option"
        data={[
          { value: 'createdAt:desc', label: 'Newest' },
          { value: 'price:asc', label: 'Price: Low to High' },
          { value: 'price:desc', label: 'Price: High to Low' },
          { value: 'name:asc', label: 'Name: A-Z' },
        ]}
        value={sortBy}
        onChange={handleSortByChange}
      />
    </Stack>
  );
});
