import React from "react";
import {View,Text,StyleSheet,Image,TouchableOpacity,}from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

const ProfileScreen = ({ navigation }) => {
  const MenuItem = ({ icon, title, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={20} color="#1AAE4B" />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#999" />
  </TouchableOpacity>
);


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* <Ionicons name="log-out-outline" size={22} color="#1AAE4B" /> */}
      </View>
      <TouchableOpacity onPress={() => navigation.goBack()}>
      
              <Image source={require("./assets/back.png")} style={styles.icon} />
            </TouchableOpacity>
      <View style={styles.profileSection}>
        <Image
          source= {require("./assets/Sravs.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Sravani</Text>
        <Text style={styles.phone}>+91 8125448264</Text>

        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.menu}>
        <MenuItem icon="receipt-outline" title="Orders" />
       <MenuItem
  icon="heart-outline"
  title="Favourites"
  onPress={() => navigation.navigate("Favourites")}
/>

        <MenuItem icon="card-outline" title="Payment Methods" />
        <MenuItem icon="gift-outline" title="Rewards & Offers" />
        <MenuItem icon="help-circle-outline" title="Help & Support" />
        <MenuItem icon="settings-outline" title="Settings" />
      </View>
    </SafeAreaView>
  );
};

const MenuItem = ({ icon, title }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuLeft}>
      <Ionicons name={icon} size={20} color="#1AAE4B" />
      <Text style={styles.menuText}>{title}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color="#999" />
  </TouchableOpacity>
);

export default ProfileScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FC",
  },

  header: {
    alignItems: "flex-end",
    padding: 16,
  },

  profileSection: {
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    fontWeight: "600",
  },
   icon: {
    width: 26,
    height: 20,
    marginLeft:15,
    bottom:30,
   },
  phone: {
    color: "#777",
    marginVertical: 4,
  },

  editBtn: {
    borderWidth: 1,
    borderColor: "#DDD",
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 6,
  },

  editText: {
    fontSize: 14,
  },

  menu: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    borderRadius: 12,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },

  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  menuText: {
    fontSize: 15,
    marginLeft: 12,
  },
});

