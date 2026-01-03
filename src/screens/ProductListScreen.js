import { useState } from 'react';
import {
  FlatList,
  TextInput,
  useWindowDimensions,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

export default function ProductListScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const numColumns = width >= 768 ? 2 : 1;

  const { data, error } = useSelector(state => state.products);
  const [search, setSearch] = useState('');

  if (error) {
    return (
      <View style={styles.noProductContainer}>
        <Text style={styles.noProductTxt}>Failed to load products</Text>
      </View>
    )
  }

  const filtered = data.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <TextInput
        placeholder="Search products"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />

      <FlatList
        data={filtered}
        numColumns={numColumns}
        key={numColumns}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('ProductDetails', { product: item })
            }
          />
        )}
      />
    </>
  );
}
const styles = StyleSheet.create({
  input: { padding: 12, borderWidth:1, borderColor:'#000', borderRadius:8, width:'90%', alignSelf:'center', marginTop:20, marginBottom:10 }, 
  noProductContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noProductTxt: { padding: 16 }
})