import React, { useEffect } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './store/store';
import RootNavigator from './navigation/RootNavigator';
import Loader from './components/Loader';
import { fetchProducts } from './store/productsSlice';
import { loadFavorites } from './utils/storage';
import { setFavorites } from './store/favoritesSlice';

function Bootstrap() {
  const dispatch = useDispatch();
  const loading = useSelector(state => state.products.loading);

  useEffect(() => {
    dispatch(fetchProducts()); // API call on app start
    loadFavorites().then(data => dispatch(setFavorites(data)));
  }, [dispatch]);

  // GLOBAL LOADER UNTIL PRODUCTS FETCHED
  if (loading) {
    return <Loader />;
  }

  return <RootNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <Bootstrap />
    </Provider>
  );
}
