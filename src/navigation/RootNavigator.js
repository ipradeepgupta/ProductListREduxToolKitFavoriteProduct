import React from 'react';
import { Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductListScreen from '../screens/ProductListScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

import productsIcon from '../assets/products.png';
import favouriteIcon from '../assets/favourite.png';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/* 🔥 DEEP LINK CONFIG */
const linking = {
  prefixes: ['myshoplite://', 'https://myshoplite.com'],
  config: {
    screens: {
      Home: {
        screens: {
          Products: '',
          Favorites: 'favorites',
        },
      },
      ProductDetails: 'product/:id',
    },
  },
};

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          const icon =
            route.name === 'Products' ? productsIcon : favouriteIcon;

          return (
            <Image
              source={icon}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? '#E11D48' : '#9CA3AF',
              }}
            />
          );
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Products" component={ProductListScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Tabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
