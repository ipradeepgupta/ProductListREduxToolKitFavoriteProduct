import { useState } from 'react';
import { Text, Image, Pressable, StyleSheet } from 'react-native';
import noImage from '../assets/noimg.jpg';

export default function ProductCard({ product, onPress }) {
  const [imageError, setImageError] = useState(false);

  const imageSource =
    product?.image && !imageError
      ? { uri: product.image }
      : noImage;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="contain"
        onError={() => setImageError(true)}
      />

      <Text style={styles.name}>{product.name}</Text>
      <Text>₹{product.price}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  image: {
    height: 120,
    width: '100%',
    marginBottom: 8,
  },
  name: {
    fontWeight: '600',
  },
});
