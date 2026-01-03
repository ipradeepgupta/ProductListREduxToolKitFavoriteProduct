import { createSlice } from '@reduxjs/toolkit';
import { saveFavorites } from '../utils/storage';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: [],
  },
  reducers: {
    setFavorites(state, action) {
      state.items = action.payload;
    },
    toggleFavorite(state, action) {
      const exists = state.items.find(
        item => item.product_id === action.payload.product_id
      );

      if (exists) {
        state.items = state.items.filter(
          item => item.product_id !== action.payload.product_id
        );
      } else {
        state.items.push(action.payload);
      }

      saveFavorites(state.items);
    },
  },
});

export const { toggleFavorite, setFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
