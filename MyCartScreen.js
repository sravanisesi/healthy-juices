import React, { useState } from "react";
import {View,Text,StyleSheet,FlatList,Image,TouchableOpacity, Button,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext } from "react";
import { CartContext } from "./CartContext";



const MyCartScreen = ({navigation}) => {
  
  const { cart, updateQty } = useContext(CartContext); 
  
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.details}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.size}>{item.size}</Text>
        <Text style={styles.price}>₹{item.price}</Text>
      </View>

      <View style={styles.qtyBox}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQty(item.id, "dec")}
        >
          <Text style={styles.qtyText}>−</Text>
        </TouchableOpacity>

        <Text style={styles.qtyNumber}>{item.qty}</Text>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQty(item.id, "inc")}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
    
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <Text style={styles.help}>?</Text>
      </View>

    
      <FlatList
        data={cart}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
        <View style={styles.placeOrderContainer}>
      <TouchableOpacity
        style={styles.placeOrderBtn}onPress={()=> navigation.navigate("OrderSuccess")}>
        <Text style={styles.placeOrderText}>Place Order</Text>
      </TouchableOpacity>
    </View>
    
    </SafeAreaView>

  );
};

export default MyCartScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FC",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 12,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },

  help: {
    fontSize: 18,
    fontWeight: "600",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },

  details: {
    flex: 1,
    marginLeft: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
  },

  size: {
    fontSize: 13,
    color: "#777",
    marginVertical: 2,
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1AAE4B",
  },

  qtyBox: {
    flexDirection: "row",
    backgroundColor: "#1AAE4B",
    borderRadius: 8,
    alignItems: "center",
  },

  qtyBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  qtyText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  qtyNumber: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    paddingHorizontal: 6,
  },
  placeOrderContainer: {
  position: "absolute",
  bottom: 90,
  left: 16,
  right: 16,
},

placeOrderBtn: {
  backgroundColor: "#128807", 
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: "center",
},

placeOrderText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "600",
},

});
