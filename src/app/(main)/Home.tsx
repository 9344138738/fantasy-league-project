// import React from "react";
// import { View, Text } from "react-native";

// const Home = () => {
//   return(
//     <View>
//       <Text>welcome to fantasy league</Text>
//     </View>
//   )
// }

// export default Home



// import React from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useNavigation } from "expo-router";
// import SearchBar from "../../screens/SearchBar"; 
// import BannerCarousel from "../../screens/BannerCarousel"; 
// import MainNews from "../../screens/news/Mainnews"; // ✅ Un-commented to test

// const Home = () => {
//   const navigation = useNavigation();

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => navigation.openDrawer()}>
//           <Ionicons name="menu" size={28} color="#fff" />
//         </TouchableOpacity>
//         <Text style={styles.title}>Fantasy League</Text>
//         <View style={styles.iconsContainer}>
//           <TouchableOpacity style={styles.iconButton}>
//             <Ionicons name="wallet-outline" size={24} color="#fff" />
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.iconButton}>
//             <Ionicons name="notifications-outline" size={24} color="#fff" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <SearchBar />
//       <BannerCarousel />
//       <MainNews /> 
//     </View>
//   );
// };

// export default Home;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#1E1E2C" },
//   header: {
//     // flexDirection: "row",
//     // justifyContent: "space-between",
//     // alignItems: "center",
//     // paddingHorizontal: 16,
//     // paddingTop: 50,
//     // paddingBottom: 10,
//     // backgroundColor: "#00ffff",
//     backgroundColor: "#00FFFF", padding: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center"
//   },
//   title: { fontSize: 22, fontWeight: "bold", color: "#fff", flex: 1, textAlign: "center" },
//   iconsContainer: { flexDirection: "row", alignItems: "center" },
//   iconButton: { marginLeft: 12 },
//   content: { flex: 1, justifyContent: "center", alignItems: "center" },
//   welcomeText: { fontSize: 18, color: "#fff", marginTop: 20 },
// });




import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import SearchBar from "../../screens/SearchBar";
import BannerCarousel from "../../screens/BannerCarousel";
import MainNews from "../../screens/news/Mainnews";
import { router } from "expo-router";

const Home = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Fantasy League</Text>

        <View style={styles.iconsContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push({ pathname: '/Upcomingmatches' })}
          >
            <Text style={styles.buttonText}>UpcomingMatches</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.walletButton}>
            <Ionicons name="wallet-outline" size={24} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchBarContainer}>
        <SearchBar />
      </View>

      <View style={styles.bannerCarouselContainer}>
        <BannerCarousel />
      </View>

      <MainNews />
    </View>
  );
};

export default Home;


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1E1E2C" },
  header: { backgroundColor: "#00FFFF", padding: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", color: "#fff", flex: 1, textAlign: "center" },
  iconsContainer: { flexDirection: "row", alignItems: "center" },
  iconButton: { marginLeft: 12 },
  walletButton: { marginLeft: 12, borderRadius: 50, padding: 10 },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  welcomeText: { fontSize: 18, color: "#fff", marginTop: 20 },
  searchBarContainer: { backgroundColor: "#00FFFF" },
  bannerCarouselContainer: { backgroundColor: "#00FFFF" },
  button: { paddingHorizontal: 10, paddingVertical: 6, backgroundColor: '#007BFF', borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: 'bold' }
});
