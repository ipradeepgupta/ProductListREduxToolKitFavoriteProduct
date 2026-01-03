import { useState } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/favoritesSlice';
import noImage from '../assets/noimg.jpg';

export default function ProductDetailsScreen({ route }) {
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);

  const products = useSelector(state => state.products.data);
  const favorites = useSelector(state => state.favorites.items);

  const product =
    route.params?.product ||
    products.find(p => p.product_id === route.params?.product_id);

  if (!product) {
    return (
      <View style={styles.noProductContainer}>
        <Text style={styles.notFoundTxt}>Product not found</Text>
      </View>
    )
  }

  const isFavorite = favorites.some(item => item.product_id === product.product_id);

  const imageSource =
    product.image && !imageError
      ? { uri: product.image }
      : noImage;

  return (
    <View style={styles.container}>
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="contain"
        onError={() => setImageError(true)}
      />

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
      </View>

      <Pressable
        style={[
          styles.favoriteButton,
          isFavorite && styles.favoriteActive,
        ]}
        onPress={() => dispatch(toggleFavorite(product))}
      >
        <Text style={styles.favoriteText}>
          {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        </Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  image: {
    height: 220,
    width: '100%',
    alignSelf: 'center',
    marginBottom: 20,
  },

  infoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },

  description: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 8,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  favoriteButton: {
    width: '70%',
    alignSelf: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#F30191',
    alignItems: 'center',
  },

  favoriteActive: {
    backgroundColor: '#9B1C6B',
  },

  favoriteText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  notFoundTxt: {
    padding: 16,
    textAlign: 'center',
  },
  noProductContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
