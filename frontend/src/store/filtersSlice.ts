import { createSlice } from '@reduxjs/toolkit';
import type { ServiceFilter } from '../types/Service';

interface FiltersState {
  filters: ServiceFilter;
}

const initialState: FiltersState = {
  filters: {
    query: '',
    minPrice: undefined,
    maxPrice: undefined,
    startDate: undefined,
    endDate: undefined
  }
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter: (state, action: { payload: { name: keyof ServiceFilter; value: string | number | undefined } }) => {
      const { name, value } = action.payload;
      state.filters[name] = value as any;
    },
    setFilters: (state, action: { payload: ServiceFilter }) => {
      state.filters = action.payload;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    }
  }
});

export const { setFilter, setFilters, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
