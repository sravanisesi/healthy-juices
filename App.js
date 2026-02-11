import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./HomeScreen";
import ProductDetailsScreen from "./ProductDetailsScreen";
import SubscriptionDetailScreen from "./SubscriptionDetailScreen";
import AllProductDetailsScreen from "./AllProductDetailsScreen";
import OrderDetailsScreen from "./OrderDetailsScreen";
import MyCartScreen from "./MyCartScreen";
import ProfileScreen from "./ProfileScreen";
import OrderSuccessScreen from "./OrderSuccessScreen";
import { CartProvider } from "./CartContext";

import { FavouritesProvider } from "./FavouritesContext";
import FavouritesScreen from "./FavouritesScreen";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
     <CartProvider>
    <FavouritesProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
          <Stack.Screen name="SubscriptionDetail" component={SubscriptionDetailScreen} />
          <Stack.Screen name="AllProductDetails" component={AllProductDetailsScreen} />
          <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
          <Stack.Screen name="MyCart" component={MyCartScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
          <Stack.Screen name="Favourites" component={FavouritesScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </FavouritesProvider>
     </CartProvider>
  );
}
