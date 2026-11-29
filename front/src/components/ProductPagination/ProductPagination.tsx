import { Pagination } from '@mantine/core';

interface ProductPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (value: number) => void;
}

export const ProductPagination: React.FC<ProductPaginationProps> = ({
  page,
  totalPages,
  onPageChange,
}) => {
  return (
    <Pagination
      total={totalPages}
      value={page}
      onChange={onPageChange}
      mt="xl"
    />
  );
};