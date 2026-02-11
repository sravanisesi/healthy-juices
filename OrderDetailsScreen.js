import React, { useState } from "react";
import {View,Text,StyleSheet,ScrollView,Image,TouchableOpacity,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PRODUCTS } from "./AllProductDetailsScreen";

export default function OrderDetailsScreen({navigation,route}) {
  const { productId } = route.params;

  const [qty, setQty] = useState(1);
  const [tip, setTip] = useState(null);
  const ITEM_PRICE = 199;
  const DELIVERY_FEE = 60;
  const GST_RATE = 0.00123; 

const itemsTotal = ITEM_PRICE * qty;
const gstAmount = Number((itemsTotal * GST_RATE).toFixed(2));
const totalAmount = itemsTotal + DELIVERY_FEE + gstAmount;
const product = PRODUCTS.find(item => item.id === productId);



  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
  
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>

          <Text style={styles.back}>‹</Text>
          <Text style={styles.headerTitle}>Order Details</Text>
          </TouchableOpacity>
        </View>
          

        <Text style={styles.sectionTitle}>Your Items</Text>

        {[1].map((_, i) => (
         <View style={styles.itemCard}>
  <Image
    source={product.image}
    style={styles.itemImage}
  />

  <View style={styles.itemInfo}>
    <Text style={styles.itemName}>{product.name}</Text>
    <Text style={styles.itemSize}>{product.size}</Text>
    <Text style={styles.itemPrice}>₹{product.price}</Text>
  </View>

  <View style={styles.qtyBox}>
    <TouchableOpacity onPress={() => qty > 1 && setQty(qty - 1)}>
      <Text style={styles.qtyBtn}>−</Text>
    </TouchableOpacity>

    <Text style={styles.qty}>{qty}</Text>

    <TouchableOpacity onPress={() => setQty(qty + 1)}>
      <Text style={styles.qtyBtn}>+</Text>
    </TouchableOpacity>
  </View>
</View>

        ))}

       <View style={styles.couponRow}>
          <Text style={styles.couponText}>View Coupons & orders</Text>
          <Text style={styles.arrow}>›</Text>
        </View>

       <View style={styles.billCard}>
          <Text style={styles.billTitle}>Bill Summary</Text>

         <Row label="Items Total" value={`₹${itemsTotal}`} />
        <Row label="Delivery Fee" value={`₹${DELIVERY_FEE}`} />
        <Row label="Handling Fee" value="Free" green />
        <Row label="GST Charges (govt. taxes)" value={`₹${gstAmount}`} />

<View style={styles.divider} />

<Row label="Total Amount" value={`₹${totalAmount}`} bold />

        </View>

        <View style={styles.instructionCard}>
          <Text style={styles.billTitle}>Delivery Instructions</Text>

          <View style={styles.instructionRow}>
            <Instruction title="Record" subtitle="Press and Hold to Record" />
            <Instruction title="Avoid Calling" />
            <Instruction title="Don't ring the bell" />
          </View>
        </View>

        <View style={styles.tipCard}>
          <Text style={styles.billTitle}>Tip your delivery partner</Text>
          <Text style={styles.tipSub}>
            100% of your tip will go to delivery partner directly
          </Text>

          <View style={styles.tipRow}>
            {[20, 30, 40, 50, 60].map((amount) => (
              <TouchableOpacity
                key={amount}
                style={[
                  styles.tipBtn,
                  tip === amount && styles.tipActive,
                ]}
                onPress={() => setTip(amount)}
              >
                <Text
                  style={[
                    styles.tipText,
                    tip === amount && styles.tipTextActive,
                  ]}
                >
                  ₹{amount}
                </Text>
              </TouchableOpacity>
            ))}

            <View style={styles.tipBtn}>
              <Text style={styles.tipText}>Custom</Text>
            </View>
          </View>
        </View>
          {/* Bottom */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.total}>₹660.74</Text>
          <Text style={styles.payText}>Pay via PhonePe UPI</Text>
        </View>

        <TouchableOpacity style={styles.placeBtn}onPress={()=> navigation.navigate("OrderSuccess")}>
          <Text style={styles.placeText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    

        {/* <TouchableOpacity style={styles.checkoutBtn} onPress={() => navigation.navigate("SelectLocation")}>
          <Text style={styles.checkoutText}>
            Select Delivery Address
          </Text>
        </TouchableOpacity> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const Row = ({ label, value, bold, green }) => (
  <View style={styles.row}>
    <Text style={[styles.rowLabel, bold && styles.bold]}>
      {label}
    </Text>
    <Text
      style={[
        styles.rowValue,
        bold && styles.bold,
        green && styles.green,
      ]}
    >
      {value}
    </Text>
  </View>
);

const Instruction = ({ title, subtitle }) => (
  <View style={styles.instructionBox}>
    <Text style={styles.instructionTitle}>{title}</Text>
    {subtitle && (
      <Text style={styles.instructionSub}>{subtitle}</Text>
    )}
  </View>
);
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7ff",
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
  },

  back: {
    fontSize: 26,
    marginRight: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
  },

  itemCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  itemImage: {
    width: 60,
    height: 60,
    resizeMode: "contain",
  },

  itemInfo: {
    flex: 1,
    marginLeft: 10,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },

  itemSize: {
    color: "#888",
    marginTop: 2,
  },

  itemPrice: {
    color: "#0b8f3c",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 4,
  },

  qtyBox: {
    flexDirection: "row",
    backgroundColor: "#0b8f3c",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    alignItems: "center",
  },

  qtyBtn: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  qtyNum: {
    color: "#fff",
    marginHorizontal: 10,
    fontWeight: "700",
  },

  couponRow: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 10,
  },

  couponText: {
    fontSize: 16,
    fontWeight: "500",
  },

  arrow: {
    fontSize: 22,
  },

  billCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },

  billTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  rowLabel: {
    color: "#666",
  },

  rowValue: {
    fontWeight: "600",
  },

  bold: {
    fontWeight: "700",
    color: "#000",
  },

  green: {
    color: "#0b8f3c",
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },

  instructionCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
  },

  instructionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  instructionBox: {
    backgroundColor: "#eef2ff",
    borderRadius: 12,
    padding: 10,
    width: "30%",
  },

  instructionTitle: {
    fontWeight: "600",
    fontSize: 13,
  },

  instructionSub: {
    fontSize: 11,
    color: "#666",
    marginTop: 4,
  },

  tipCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
  },

  tipSub: {
    color: "#666",
    fontSize: 13,
    marginBottom: 10,
  },

  tipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  tipBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  tipActive: {
    borderColor: "#0b8f3c",
    backgroundColor: "#e9f8f0",
  },

  tipText: {
    fontWeight: "600",
  },

  tipTextActive: {
    color: "#0b8f3c",
  },

  checkoutBtn: {
    backgroundColor: "#0b8f3c",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginVertical: 20,
  },

  checkoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  
  phone: {
    fontSize: 13,
    color: "#1AAE4B",
  },

  change: {
    color: "#1AAE4B",
    fontWeight: "600",
  },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "auto",
  },

  total: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1AAE4B",
  },

  payText: {
    fontSize: 12,
    color: "#777",
  },

  placeBtn: {
    backgroundColor: "#1AAE4B",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 10,
  },

  placeText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  itemCard: {
  backgroundColor: "#fff",
  borderRadius: 14,
  padding: 14,
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 12,
  elevation: 2,          // Android shadow
},

itemImage: {
  width: 70,
  height: 70,
  resizeMode: "contain",
  borderRadius: 8,
},

itemInfo: {
  flex: 1,
  marginLeft: 12,
},

itemName: {
  fontSize: 16,
  fontWeight: "600",
  color: "#222",
},

itemSize: {
  fontSize: 12,
  color: "#888",
  marginVertical: 2,
},

itemPrice: {
  fontSize: 16,
  fontWeight: "700",
  color: "#0b8f3c",
  marginTop: 4,
},

qtyBox: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#0b8f3c",
  borderRadius: 8,
  paddingHorizontal: 10,
  height: 34,
},

qtyBtn: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "700",
  paddingHorizontal: 6,
},

qty: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "600",
  marginHorizontal: 6,
},

});
