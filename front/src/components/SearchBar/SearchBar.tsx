import { TextInput } from '@mantine/core';
import { memo } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <TextInput
      label="Search products"
      placeholder="Search..."
      value={value}
      onChange={handleInputChange}
      mb="lg"
    />
  );
};


