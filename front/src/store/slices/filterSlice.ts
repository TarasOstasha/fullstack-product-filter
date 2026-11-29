import { createSlice } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface FilterState {
  search: string;
  page: number;
//   priceRange: [number, number];
//   sortBy: string;
}


const initialState: FilterState = {
  search: '',
  page: 1,
//   priceRange: [10, 5000],
//   sortBy: 'createdAt:desc',
};


const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    }
  },
});

export const { setSearch, setPage } = filterSlice.actions;
export default filterSlice.reducer;