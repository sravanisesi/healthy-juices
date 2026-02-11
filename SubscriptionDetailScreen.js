import React from "react";
import { View,Text,StyleSheet,ScrollView,TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SubscriptionDetailScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.back}>‹</Text>
          <Text style={styles.headerTitle}>Subscription Details</Text>
          <Text style={styles.help}>?</Text>
        </View>
    
        <Text style={styles.sectionTitle}>Available Plans</Text>

        <View style={[styles.card, styles.basicCard]}>
          <Text style={styles.planTitle}>Basic</Text>
          <Text style={styles.planPrice}>Free</Text>

          <View style={styles.line} />

          <Text style={styles.point}>• Order juices anytime (no commitment)</Text>
          <Text style={styles.point}>• Access to all juice flavors</Text>
          <Text style={styles.point}>• Standard delivery</Text>
          <Text style={styles.point}>• Pay per order</Text>
          <Text style={styles.point}>• No subscription required</Text>
        </View>

        <View style={[styles.card, styles.weeklyCard]}>
          <Text style={[styles.planTitle, styles.weeklyText]}>Weekly</Text>
          <Text style={styles.planPrice}>₹299 / Month</Text>

          <View style={styles.line} />

          <Text style={styles.point}>• Order juices anytime (no commitment)</Text>
          <Text style={styles.point}>• Access to all juice flavors</Text>
          <Text style={styles.point}>• Standard delivery</Text>
          <Text style={styles.point}>• Pay per order</Text>
        </View>

         <View style={[styles.card, styles.MonthlyCard]}>
          <Text style={styles.planTitle}>Monthly</Text>
          <Text style={styles.planPrice}>₹1299 / Month</Text>

          <View style={styles.line} />

          <Text style={styles.point}>• Order juices anytime (no commitment)</Text>
          <Text style={styles.point}>• Access to all juice flavors</Text>
          <Text style={styles.point}>• Standard delivery</Text>
          <Text style={styles.point}>• Pay per order</Text>
          <Text style={styles.point}>• No subscription required</Text>
        </View>
         </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
   back: {
    fontSize: 26,
  },
   headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  help: {
    fontSize: 18,
    fontWeight: "600",
  },
  sectionTitle: {
    marginTop: 25,
    fontSize: 16,
    fontWeight: "600",
  },
  card: {
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
  },
  basicCard: {
    backgroundColor: "#eaffef",
    borderColor: "#1abc5c",
  },
  weeklyCard: {
    backgroundColor: "#fff0fa",
    borderColor: "#ff4fc3",
  },
  MonthlyCard:{
    backgroundColor:"#e8e6fdff",
    borderColor:"#382dceff",
  },
  planTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  weeklyText: {
    color: "#ff4fc3",
  },
  planPrice: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "600",
  },
  line: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 12,
  },
  point: {
    fontSize: 13,
    marginBottom: 6,
    color: "#333",
  },
});
