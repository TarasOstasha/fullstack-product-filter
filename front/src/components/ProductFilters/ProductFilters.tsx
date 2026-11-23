import { RangeSlider, Select, Stack } from '@mantine/core';

interface ProductFiltersProps {
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortByChange,
}) => {
  const handlePriceRangeChange = (value: [number, number]) => {
    onPriceRangeChange(value);
  };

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
        onChange={handlePriceRangeChange}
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
};
