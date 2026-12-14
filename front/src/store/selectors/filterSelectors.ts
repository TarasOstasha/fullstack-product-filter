
import type { RootState } from '../store';


export const selectSearch = (state: RootState) => state.filters.search;

export const selectPage = (state: RootState) => state.filters.page;

export const selectSortBy = (state: RootState) => state.filters.sortBy;

export const selectAppliedPriceRange = (state: RootState) => state.filters.appliedPriceRange;