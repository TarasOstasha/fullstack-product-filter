import { createSlice } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface FilterState {
  search: string;
//   priceRange: [number, number];
//   sortBy: string;
}


const initialState: FilterState = {
  search: '',
//   priceRange: [10, 5000],
//   sortBy: 'createdAt:desc',
};


const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  },
});

export const { setSearch } = filterSlice.actions;
export default filterSlice.reducer;