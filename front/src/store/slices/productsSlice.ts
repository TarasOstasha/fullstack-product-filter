import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Product } from '../../types/product';
import { getProducts } from '../../api/productsApi';

interface ProductsState {
  products: Product[];
  totalPages: number;
  loading: boolean;
  error: string | null;
  currentRequestId: string | null;
}

interface FetchProductsParams {
  search: string;
  page: number;
  minPrice: number;
  maxPrice: number;
  sortBy: string;
  order: string;
}

const initialState: ProductsState = {
  products: [],
  totalPages: 1,
  loading: false,
  error: null,
  currentRequestId: null,
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params: FetchProductsParams, thunkAPI) => {
    const response = await getProducts({
      ...params,
      signal: thunkAPI.signal,
    });

    return response;
  },
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state, action) => {
      state.loading = true;
      state.error = null;
      state.currentRequestId = action.meta.requestId;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      if (state.currentRequestId !== action.meta.requestId) {
        return;
      }

      state.loading = false;
      state.products = action.payload.data;
      state.totalPages = action.payload.pagination.totalPages;
      state.currentRequestId = null;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      if (state.currentRequestId !== action.meta.requestId) {
        return;
      }
      state.loading = false;
      state.currentRequestId = null;
      if (!action.meta.aborted) {
        state.error = action.error.message ?? 'Failed to load products';
      }
    });
  },
});

export default productsSlice.reducer;
