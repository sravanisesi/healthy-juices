import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, FlatList, Image, TouchableOpacity, route } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { FavouritesContext } from "./FavouritesContext";
import Ionicons from "@expo/vector-icons/Ionicons";





export const PRODUCTS = [
  {
    id: "1",
    name: "Amla Juice",
    size: "100ml",
    price: 89,
    category: "fruit",
    description: "Amla (Indian Gooseberry) juice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/amla.png"),
  },
  {
    id: "2",
    name: "Orange Juice",
    size: "100ml",
    price: 79,
    category: "fruit",
    description: "Orange juice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/juice2.png"),
  },
  {
    id: "3",
    name: "Beetroot Juice",
    size: "100ml",
    price: 69,
    category: "vegetable",
    description: "BeetRoot juice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/vegetable3.png"),
  },
  {
    id: "4",
    name: "WaterMelon Juice",
    size: "100ml",
    price: 75,
    category: "fruit",
    description: "WaterMelon juice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/juice3.png"),
  },

  {
    id: "5",
    name: "Mixed Fruit Juice",
    size: "100ml",
    price: 80,
    category: "fruit",
    description: "MixedFruitjuice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/juice1.png"),

  },
  {
    id: "6",
    name: "vegetable Juice",
    size: "100ml",
    price: 80,
    category: "vegetable",
    description: "Vegetable juice is packed with Vitamin C and  antioxidants, offering benefits like boosting immunity, improving digestion (reducing acidity/constipation), supporting heart health.",
    image: require("./assets/vegetable.png"),

  },

];

export default function AllProductsScreen({ navigation, route }) {


  const [cart, setCart] = useState({});
  const initialCategory = route?.params?.category || "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchText, setserachText] = useState("");
  const { toggleFavourite, isFavourite } = useContext(FavouritesContext);


  const addItem = (id) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };
  const filteredProducts = PRODUCTS.filter(item => {
    const matchCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    const matchSearch =
      item.name.toLowerCase().includes(searchText.toLowerCase());

    return matchCategory && matchSearch;
  });

  const removeItem = (id) => {
    if (cart[id] > 1) {
      setCart((prev) => ({ ...prev, [id]: prev[id] - 1 }));
    } else {
      const copy = { ...cart };
      delete copy[id];
      setCart(copy);
    }
  };

  const renderItem = ({ item }) => {
    const qty = cart[item.id] || 0;

    return (
      <View style={styles.card}>
     
 <TouchableOpacity
  style={styles.heart}
  onPress={() => toggleFavourite(item)}
>
  <Ionicons
    name={isFavourite(item.id) ? "heart" : "heart-outline"}
    size={20}
    color={isFavourite(item.id) ? "red" : "#000"}
  />
</TouchableOpacity>




        <TouchableOpacity onPress={() => navigation.navigate("ProductDetails", {
          productId: item.id,
        })}>
          <Image
            source={item.image}
            style={styles.image}
          />
        </TouchableOpacity>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.size}>{item.size}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{item.price}</Text>

          {qty === 0 ? (
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addItem(item.id)}
            >
              <Text style={styles.addText}>+</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => removeItem(item.id)}>
                <Text style={styles.qtyText}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qtyNumber}>{qty}</Text>

              <TouchableOpacity onPress={() => addItem(item.id)}>
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
      <TouchableOpacity onPress={() => navigation.goBack()}>

        <Image source={require("./assets/back.png")} style={styles.icon} />
      </TouchableOpacity>
      <Text style={styles.header}>All Products</Text>
       </View>

      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search for Fresh Juices"
          value={searchText}
          onChangeText={setserachText}
          style={styles.searchInput}
        />
        <Text style={styles.mic}></Text>
      </View>
      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[
            styles.filterBtn,
            selectedCategory === "all" && styles.activeBtn,
          ]}
          onPress={() => setSelectedCategory("all")}
        >
          <Text
            style={[
              styles.filterText,
              selectedCategory === "all" && styles.activeText,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterBtn, selectedCategory === "fruit" && styles.activeBtn,]}
          onPress={() => setSelectedCategory("fruit")}
        >
          <Text
            style={[styles.filterText, selectedCategory === "fruit" && styles.activeText,]}
          >
            Fruit Juices
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.filterBtn, selectedCategory === "vegetable" && styles.activeBtn,]}
          onPress={() => setSelectedCategory("vegetable")}
        >
          <Text
            style={[
              styles.filterText,
              selectedCategory === "vegetable" && styles.activeText,
            ]}
          >
            Vegetable Juices
          </Text>
        </TouchableOpacity>
      </View>


      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    paddingHorizontal: 16,
    paddingVertical:20,
  },

  header: {
    fontSize: 20,
    fontWeight: "700",
   textAlign: "center", 
  },
   top:{
    // flex:1,
  flexDirection:"row"
   },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    height: 45,
  },
  icon: {
    width: 16,
    height: 16,
  },
  mic: {
    fontSize: 18,
  },
  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#0b8f3c",
    marginHorizontal: 4,
    alignItems: "center",
  },

  filterText: {
    color: "#0b8f3c",
    fontWeight: "600",
    fontSize: 13,
  },

  activeBtn: {
    backgroundColor: "#0b8f3c",
  },

  activeText: {
    color: "#fff",
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
  },

  heart: {
    position: "absolute",
    top: 8,
    right: 8,
    zIndex: 1,
  },

  heartText: {
    fontSize: 18,
  },

  image: {
    width: "100%",
    height: 90,
    resizeMode: "contain",
    marginTop: 10,
  },

  name: {
    fontWeight: "600",
    marginTop: 8,
  },

  size: {
    color: "#888",
    fontSize: 12,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    color: "#0b8f3c",
    fontWeight: "700",
    fontSize: 16,
  },

  addBtn: {
    backgroundColor: "#0b8f3c",
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  addText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0b8f3c",
    borderRadius: 6,
    paddingHorizontal: 8,
    height: 28,
  },

  qtyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  qtyNumber: {
    color: "#fff",
    marginHorizontal: 8,
    fontWeight: "700",
  },
  heartText: {
  fontSize: 18,
  color: "#f7f2f2ff",   
},

heartActive: {
  color: "red",
},

});
