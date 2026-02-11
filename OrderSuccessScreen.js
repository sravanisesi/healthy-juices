import React from "react";
import {View,Text,StyleSheet,TouchableOpacity,} from "react-native"
import { Ionicons } from "@expo/vector-icons";

const OrderSuccessScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark" size={100} color="#fff" />
      </View>


      <Text style={styles.title}>Your Order Placed Successfully</Text>

      <Text style={styles.subText}>You saved ₹30 on this order</Text>

      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>Tip your delivery partner</Text>
        <Text style={styles.tipDesc}>
          100% of your tip goes to delivery partner directly
        </Text>

        <View style={styles.tipRow}>
          {["₹20", "₹30", "₹40", "₹50", "₹60"].map((item) => (
            <TouchableOpacity key={item} style={styles.tipBtn}>
              <Text style={styles.tipText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.customBtn}>
          <Text style={styles.customText}>Custom</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>

    </View>
  );
};

export default OrderSuccessScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 60,
  },

  iconCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#4CAF50",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 23,
    fontWeight: "600",
    color: "#2e7d32",
    marginBottom: 5,
  },

  subText: {
    fontSize: 14,
    color: "#3f51b5",
    marginBottom: 25,
  },

  tipBox: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#4CAF50",
    borderRadius: 10,
    padding: 15,
  },

  tipTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 4,
  },

  tipDesc: {
    fontSize: 12,
    color: "#777",
    marginBottom: 10,
  },

  tipRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  tipBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },

  tipText: {
    fontSize: 13,
  },

  customBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    borderRadius: 6,
    alignItems: "center",
  },

  customText: {
    fontSize: 13,
  },

  backBtn: {
    marginTop: 30,
  },

  backText: {
    color: "#4CAF50",
    fontSize: 15,
    fontWeight: "500",
  },
});
