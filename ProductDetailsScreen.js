import React, { useState } from "react";
import {Text,View,StyleSheet,Image,TouchableOpacity,ScrollView,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PRODUCTS } from "./AllProductDetailsScreen";
import { useContext } from "react";
import { CartContext } from "./CartContext";


export default function ProductDetailScreen({navigation,route}) {
   const { productId } = route.params;
   const { addToCart } = useContext(CartContext);


  const [qty, setQty] = useState(0);

  const [plan, setPlan] = useState("weekly");
  const product = PRODUCTS.find(
  (item) => item.id === productId
);

console.log("product",product)


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity>
            <Image source={require("./assets/back.png")} style={styles.icon} />
          </TouchableOpacity>

          <TouchableOpacity>
            <Image
              source={require("./assets/favourite.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
        <Image
          source={product.image}
          style={styles.productImage}
        />
        <View style={styles.card}>
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.title}>{product.name}</Text>
              <Text style={styles.ml}>100ml</Text>
            </View>

            <Text style={styles.off}>20% Off</Text>
          </View>
          <View style={styles.priceRow}>
            <View style={styles.priceBox}>
              <Text style={styles.price}>₹89</Text>
            </View>

            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => setQty(qty - 1)}>
                <Text style={styles.qtyBtn}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qty}>{qty}</Text>

              <TouchableOpacity onPress={() => setQty(qty + 1)}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.desc}>
            {product.description}
          </Text>
          
          <TouchableOpacity style={styles.nutrition}>
            <Text style={styles.nutritionText}>Nutrition Information</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <Text style={styles.select}>Select Size</Text>

          <View style={styles.planRow}>
            <TouchableOpacity
              style={[styles.planBox, plan === "weekly" && styles.activePlan]}
              onPress={() => setPlan("weekly")}
            >
              <Text style={styles.planPrice}>₹299</Text>
              <Text style={styles.planText}>Weekly</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.planBox, plan === "monthly" && styles.activePlan]}
              onPress={() => setPlan("monthly")}
            >
              <Text style={styles.planPrice}>₹1299</Text>
              <Text style={styles.planText}>Monthly</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
  style={styles.orderBtn}
  onPress={() =>
    navigation.navigate("OrderDetails", {
      productId: product.id,
    })
  }
>
  <Text style={styles.orderText}>Order Now</Text>
</TouchableOpacity>


       <TouchableOpacity style={styles.cartBtn} onPress={() => {addToCart(product);navigation.navigate("MyCart");}}>

          <Image
            source={require("./assets/cart.png")}
            style={styles.cartIcon}
          />
          <View style={styles.cartBadge}>
            <Text style={styles.badgeText}></Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  icon: {
    width: 26,
    height: 26,
  },
  productImage: {
    width: "100%",
    height: 260,
    resizeMode: "contain",
  },
  card: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    marginTop: -30,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
  },

 ml: {
    color: "#888",
    marginTop: 4,
  },

  off: {
    color: "#1aa23f",
    fontWeight: "600",
    fontSize: 16,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    alignItems: "center",
  },

  priceBox: {
    backgroundColor: "#0b8f35",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },

  price: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  qtyBox: {
    flexDirection: "row",
    backgroundColor: "#0b8f35",
    borderRadius: 12,
    paddingHorizontal: 14,
    alignItems: "center",
  },

  qtyBtn: {
    color: "#fff",
    fontSize: 22,
    paddingHorizontal: 10,
  },

  qty: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  desc: {
    color: "#777",
    lineHeight: 22,
    marginTop: 20,
  },

  nutrition: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f6f6f6",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },

  nutritionText: {
    fontWeight: "600",
  },

  arrow: {
    fontSize: 20,
  },

  select: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 25,
  },

  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  planBox: {
    width: "48%",
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 16,
    padding: 18,
    alignItems: "center",
  },

  activePlan: {
    borderColor: "#1aa23f",
    backgroundColor: "#ecfff2",
  },

  planPrice: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1aa23f",
  },

  planText: {
    marginTop: 6,
    fontSize: 16,
  },

  bottomBar: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fff",
    alignItems: "center",
  },

  orderBtn: {
    flex: 1,
    backgroundColor: "#0b8f35",
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
    marginRight: 12,
  },

  orderText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  cartBtn: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: "#0b8f35",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  cartIcon: {
    width: 26,
    height: 26,
  },

  cartBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#0b8f35",
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  }
});   