import { createSlice } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface FilterState {
  search: string;
  page: number;
  appliedPriceRange: [number, number];
  sortBy: string;
}


const initialState: FilterState = {
  search: '',
  page: 1,
  appliedPriceRange: [10, 5000],
  sortBy: 'createdAt:desc',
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
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
      state.page = 1;
    },
    setAppliedPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.appliedPriceRange = action.payload;
      state.page = 1;
    }
  },
});

export const { setSearch, setPage, setSortBy, setAppliedPriceRange } = filterSlice.actions;
export default filterSlice.reducer;