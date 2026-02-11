import React,{useState}from "react";
import {View,Text,StyleSheet,TextInput, TouchableOpacity,ScrollView,route,Modal} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import { Linking } from "react-native";
import { Image } from "react-native";

const SEARCH_DATA = [
  { id: "c1",
    type: "category",
    name: "Fruit Juices",
   categoryKey: "fruit", 
    image: 
      require("./assets/juice1.png"),
     
   },
          
  { id: "c2",
   type: "category",
   name: "Vegetable Juices", 
   categoryKey: "vegetable",
   image: 
      require("./assets/vegetable.png"),
     
   },

  { id: "1", type: "product", name: "Amla Juice", price: "₹148", image: require("./assets/amla.png") },
  { id: "2", type: "product", name: "Orange Juice", price: "₹120", image: require("./assets/juice2.png") },
  { id: "3", type: "product", name: "Beetroot Juice", price: "₹110", image: require("./assets/vegetable3.png") },
   { id: "4", type: "product", name: "WaterMelon Juice", price: "₹148", image: require("./assets/juice3.png") },
  { id: "5", type: "product", name: "MixedFruit Juice", price: "₹120", image: require("./assets/juice1.png") },
  { id: "6", type: "product", name: "Vegetable Juice", price: "₹110", image: require("./assets/vegetable.png") },
  
];

const categories = [
  {
    title: "Fruit Juices",
    categoryKey: "fruit",
    images: [
      require("./assets/juice1.png"),
      require("./assets/juice2.png"),
      require("./assets/juice3.png"),
      require("./assets/juice4.png"),
    ],
  },
  {
    title: "Vegetable Juices",
    categoryKey: "vegetable",
    images: [
      require("./assets/vegetable.png"),
      require("./assets/vegetable2.png"),
      require("./assets/vegetable3.png"),
      require("./assets/vegetable4.png"),
    ],
  },
];

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");
  const [showOffer, setShowOffer] = useState(false);
  const filteredResults = SEARCH_DATA.filter(item =>
  item.name.toLowerCase().includes(searchText.toLowerCase())
);

  const openGoogleMaps = () => {
  const location = "PB House, Madhapur, Hyderabad, Telangana";
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location
  )}`;
  Linking.openURL(url);
};
return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
       <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.iconBox}>
            
              <Image
                source={require("./assets/Location.png")}
                style={styles.icon}
              />
            
            </View>
            <View>
         <TouchableOpacity onPress={openGoogleMaps}>
          <Text style={styles.location}>📍 PB House, Madhapur</Text>
        <Text style={styles.subLocation}> Hyderabad · Telangana</Text>
       </TouchableOpacity>
          </View>

          </View>

          <View style={styles.iconBox}>
            <Image source={require("./assets/bell.png")} style={styles.icon} />
          </View>
        </View>
        <View style={styles.searchBox}>
          <Image
            source={require("./assets/Search.png")}
            style={styles.searchIcon}
          />
          {searchText.length > 0 && (
      <View style={styles.dropdown}>
      {filteredResults.map(item => (
      <TouchableOpacity
        key={item.id}
        style={styles.dropdownItem}
        onPress={() => {
          setSearchText("");

          if (item.type === "category") {
            navigation.navigate("AllProductDetails", {
              category: item.categoryKey,
            });
          } else {
            navigation.navigate("ProductDetails", {
              productId: item.id,
            });
          }
        }}
      >
        <Text style={styles.dropdownText}>{item.name}</Text>
      </TouchableOpacity>
    ))}
  </View>
)}

         <TextInput
          placeholder="Search for Fresh Juices"
          placeholderTextColor="#777"
         style={styles.searchInput}
         value={searchText}
         onChangeText={setSearchText}
         />

          <Image
            source={require("./assets/Microphone.png")}
            style={styles.micIcon}
          />
        </View>
        <View style={styles.welcomeSection}>
          <Image source={require("./assets/bag.png")} style={styles.bag} />
          <Text style={styles.welcome}>WELCOME</Text>
          <Image source={require("./assets/bag.png")} style={styles.bag} />
        </View>
          
        <Text style={styles.subText}>Order Now and enjoy offers</Text>
        <View style={styles.offerTitle}>
          
          <Text style={styles.offerTitleText}>Offers for You</Text>
        </View>
        <View style={styles.offerRow}>
          <View style={styles.offerCard}>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
                   <Image
            source={require("./assets/bag.png")}
            style={styles.tabIcon}
              />
              <View>
               
 

               <TouchableOpacity style={styles.offerBtn}onPress={() => setShowOffer(true)}>
               <Text style={styles.offerMain}>50rs off on every order</Text> 
            <Text style={styles.offerSub}>Get offer</Text>
            </TouchableOpacity>
            </View>
            
          </View>
          <Modal
  visible={showOffer}
  transparent
  animationType="slide"
>
  <View style={styles.overlay}>
    <View style={styles.sheet}>
      <TouchableOpacity
        style={styles.closeBtn}
        onPress={() => setShowOffer(false)}
      >
        <Text style={{ fontSize: 18 }}>✕</Text>
      </TouchableOpacity>
      <View style={styles.offericonBox}>
        <Text style={styles.percent}>%</Text>
      </View>

      <Text style={styles.title}>Get FLAT ₹50 OFF</Text>
      <Text style={styles.subTitle}>
        on your first order above ₹199
      </Text>
      <View style={styles.point}>
        <Text>✅ Offer will be auto applied</Text>
      </View>
      <View style={styles.point}>
        <Text>✅ Not applicable on select items</Text>
      </View>
      <View style={styles.point}>
        <Text>✅ Limited period offer</Text>
      </View>
      <TouchableOpacity
        style={styles.gotItBtn}
        onPress={() => setShowOffer(false)}
      >
        <Text style={styles.gotItText}>Got it, thanks!</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>

          

          <View style={styles.offerCard}>
            <Image
            source={require("./assets/bag.png")}
            style={styles.tabIcon}
          />
          <View>
          <Text style={styles.offerMain}>Free Delivery on order</Text>
            <Text style={styles.offerSub}>Get offer</Text>
            </View>
          </View>
        </View>

        <View style={styles.specialCard}>
          <View style={styles.specialHeader}>
            <Text style={styles.specialText}>⚡ Today’s Special</Text>
            <View style={styles.popular}>
              <Text style={styles.popularText}>⭐ Popular</Text>
            </View>
          </View>

          <View style={styles.specialContent}>
            <View>
              <Text style={styles.juice}>Amla Juice</Text>
             
             
              <Text style={styles.price}>148/-</Text>

              <TouchableOpacity style={styles.orderBtn} onPress={() =>navigation.navigate("OrderDetails")}>
                <Text style={styles.orderText}>Order Now →</Text>
              </TouchableOpacity>
            </View>
                
            <TouchableOpacity
  onPress={() =>
    navigation.navigate("ProductDetails", {
      productId:"1"
    })
  }
>
      <Image source={require("./assets/amla.png")} style={styles.amlaImg} />
  
</TouchableOpacity>

          </View>
        </View>
        <View style={styles.recommendHeader}>
          <Text style={styles.recommend}>Recommender For You</Text>
        
           <Text style={styles.viewAll} onPress={() =>navigation.navigate("AllProductDetails", {category: "all",}) }>
            View All →
           </Text>

        </View>
            
        <View style={styles.gridRow}>
          {categories.map((item, i) => (
            
               <TouchableOpacity
                      key={i}
                     style={styles.categoryCard} onPress={() =>navigation.navigate("AllProductDetails", {category: item.categoryKey,})
                    }
                 >


              <View style={styles.imageGrid}>
                {item.images.map((img, index) => (
                  <Image key={index} source={img} style={styles.gridImg} />
                ))}
              </View>
              <Text style={styles.categoryText}>{item.title}</Text>
            </TouchableOpacity>

            
        
           
          ))}
        </View>
        <View style={styles.subscribe}>
          <Text style={styles.subscribeTitle}>Subscribe and Save!</Text>
          <Text style={styles.subscribeSub}>
            Get 20% Off on weekly subscription plan
          </Text>

         <TouchableOpacity style={styles.planBtn}
             onPress={() => navigation.navigate("SubscriptionDetail")}
        >
  <Text style={styles.planText}>View Plans →</Text>
</TouchableOpacity>

        </View>
      </ScrollView>
      <View style={styles.bottomTab}>
        <TouchableOpacity style={styles.tabItem}>
          <Image source={require("./assets/home.png")} style={styles.tabIcon} />
          <Text style={styles.activeTab}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate("AllProductDetails")}
>
          <Image
            source={require("./assets/explore.png")}
            style={styles.tabIcon}
          />
          <Text style={styles.tab}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem}onPress={()=>navigation.navigate("MyCart")}>
          <Image source={require("./assets/cart.png")} style={styles.tabIcon} />
          <Text style={styles.tab}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={()=>navigation.navigate("Profile")}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.tabIcon}
          />
          <Text style={styles.tab}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b7a33",
  },
  header: {
    flexDirection: "row",
     justifyContent: "space-between",
     padding: 20,
  },
 headerLeft: { 
  flexDirection: "row",
   alignItems: "center" 
  },
  iconBox: {
       width: 44,
       height: 44,
       backgroundColor: "#fff",
       borderRadius: 22,
       justifyContent: "center",
       alignItems: "center",
       marginRight: 12,
  },

  icon: { 
    width: 18,
   height: 22, 
  },

  name: { 
    color: "#fff", 
    fontSize: 22, 
    fontWeight: "600" 
  },

  location: {
     color: "#d8ffd8", 
     fontSize: 14 
    },

  searchBox: {
    position:"relative",
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 14,
    alignItems: "center",
    paddingHorizontal: 12,
    flex:1,
  },

  searchInput: { 
    flex: 1, 
    height: 50, 
    fontSize: 16
   },

  searchIcon: {
     width: 18, 
     height: 18
   },

  micIcon: { 
    // fontSize:15,
    width: 14,
   height: 23 ,
  },
  welcomeSection: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
    alignItems: "center",
  },
 welcome: { 
  fontSize: 36, 
  fontWeight: "800", 
  color: "#f6c453" 
},
bag: {
   width: 40,
   height: 40,
   marginHorizontal: 10
   },

  subText: { 
    textAlign: "center",
     color: "#fff",
      marginTop: 8 
    },

  offerTitle: {
    alignSelf: "center",
    backgroundColor: "#1aa23f",
    paddingHorizontal: 25,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 20,
  },

  offerTitleText: {
     color: "#fff",
      fontWeight: "600"
     },

  offerRow: {
    flexDirection: "row",
   justifyContent: "space-between",
    padding: 15,
  },
   offerCard: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    gap:5,
    top:2,
  },
  offerMain: {
     fontWeight: "600"
   },

  offerSub: {
     color: "#1aa23f",
      marginTop: 5
   },
specialCard: {
    backgroundColor: "#1f2922ff",
    margin: 20,
   borderRadius: 20,
    padding: 20,
  },
specialHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
 popular: {
    backgroundColor: "#ffd400",
    borderRadius: 20,
   paddingHorizontal: 12,
  },
 popularText: { 
  fontWeight: "600" 
},

  specialText: {
     color: "#fff",
      fontSize: 18, 
      fontWeight: "600" 
    },

  specialContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  juice: {
     color: "#fff",
     fontSize: 26,
     fontWeight: "700"
   },

  price: { 
    color: "#fff",
     fontSize: 22,
     marginVertical: 8
  },
 orderBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
     paddingVertical: 10,
    borderRadius: 20,
  },

  orderText: { 
    color: "#0b7a33",
    fontWeight: "600"
  },

  amlaImg: {
     width: 120,
     height: 120 
  },

  recommendHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginTop: 10,
    // backgroundColor: "white",
  },

  recommend: {
     fontSize: 18, 
     fontWeight: "600" 
    },

  viewAll: { 
    color: "#f1f7f3ff"
   },

  gridRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 15,
    justifyContent: "space-between",
  },
  categoryCard: {
    backgroundColor: "#bfe6c8",
    width: "48%",
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
  },

  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridImg: { 
    width: "48%", 
    height: 60, 
    marginBottom: 6
   },
  categoryText: {
     textAlign: "center",
     fontWeight: "600",
     marginTop: 5 
    },

  subscribe: {
    backgroundColor: "#cbb8ff",
    margin: 20,
    borderRadius: 20,
    padding: 20,
  },

  subscribeTitle: { 
    fontSize: 20, 
    fontWeight: "700"
   },

  subscribeSub: {
     marginVertical: 8
  },

  planBtn: {
    backgroundColor: "#fff",
    alignSelf: "flex-start",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
  },

  planText: { 
    fontWeight: "600"
   },

  tabItem: {
    alignItems: "center",
    justifyContent: "center",
  },

  tabIcon: {
    width: 22,
    height: 22,
    marginBottom: 4,
  },

  bottomTab: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15,
    backgroundColor: "#fff",
  },

  tab: {
     color: "#888" 
  },

  activeTab: { 
    color: "#0b7a33",
    fontWeight: "700"
 },
 subLocation: {
  color: "#d8ffd8",
  fontSize: 12,
},
dropdown: {
  backgroundColor: "#fff",
  marginHorizontal: 20,
  borderRadius: 12,
  marginTop: 10,
  elevation: 10,
  position:"absolute",
  top:40,
  zIndex:50,
  flex:1,
},

dropdownItem: {
  padding: 12,
  borderBottomWidth: 0.5,
  borderColor: "#ddd",
},

dropdownText: {
  fontSize: 16,

},
offerBtn: {
    backgroundColor: "#e6ece8ff",
    padding: 5,
    borderRadius: 6,
    alignItems: "center",
    margin: 7,
  },
  offerBtnText: {
    color: "#fff",
    fontWeight: "600",
  },
   overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  sheet: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
   closeBtn: {
    alignSelf: "center",
    marginBottom: 10,
  },
   offericonBox: {
    alignSelf: "center",
    backgroundColor: "#FFD54F",
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
   percent: {
    fontSize: 30,
    fontWeight: "700",
  },
   title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
  },

  subTitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: 16,
  },
  
  point: {
    marginVertical: 4,
  },

  gotItBtn: {
    backgroundColor: "#1AAE4B",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  gotItText: {
    color: "#fff",
    fontWeight: "600",
  },
})