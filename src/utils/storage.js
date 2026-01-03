import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'FAVORITES';

export const saveFavorites = async items => {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
};

export const loadFavorites = async () => {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
};
