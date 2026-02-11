import React, { useContext } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FavouritesContext } from "./FavouritesContext";

export default function FavouritesScreen() {
  const { favourites } = useContext(FavouritesContext);

  if (favourites.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>No favourites ❤️</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F6F8FC",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 90,
    resizeMode: "contain",
  },
  name: {
    fontWeight: "600",
    marginTop: 6,
  },
  price: {
    color: "#1AAE4B",
    fontWeight: "700",
  },
});
