import { configureStore } from '@reduxjs/toolkit';
import filterReducer from './slices/filterSlice';
import productsReducer from './slices/productsSlice';

export const store = configureStore({
  reducer: {
    filters: filterReducer,
    products: productsReducer,
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;