import { FlatList, Text, View, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

export default function FavoritesScreen({ navigation }) {
  const favorites = useSelector(state => state.favorites.items);

  if (!favorites.length) {
    return <View style={styles.noFevProducts}>
              <Text style={{ padding: 16 }}>No favorites yet</Text>
          </View>
  }

  return (
    <FlatList
      data={favorites}
      renderItem={({ item }) => (
        <ProductCard
          product={item}
          onPress={() =>
            navigation.navigate('ProductDetails', { product: item })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  noFevProducts:{flex:1, justifyContent:'center', alignItems:'center'}
})
