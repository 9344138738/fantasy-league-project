// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Switch,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { BadgeCheck } from "lucide-react-native";
// import { useNavigation } from "expo-router";
// import { ProgressBar } from "react-native-paper";

// const ContestPage = () => {
//   const navigation = useNavigation();
//   const [timeLeft, setTimeLeft] = useState(38 * 60 + 42); // 38m 42s in seconds
//   const [isEnabled, setIsEnabled] = useState(false);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${minutes}m ${secs}s`;
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <View>
//           <TouchableOpacity
//             onPress={() => navigation.goBack()}
//             style={styles.backButton}
//           >
//             <Ionicons name="arrow-back" size={24} color="#fff" />
//             <Text style={styles.headerText}>YG Vs HT</Text>
//           </TouchableOpacity>
//           <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
//         </View>
//         <View style={styles.walletContainer}>
//           <Ionicons name="wallet-outline" size={24} color="#fff" />
//           <Text style={styles.walletText}>0 yen</Text>
//           <TouchableOpacity style={styles.addButton}>
//             <Ionicons name="add" size={24} color="#000" />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Ionicons name="settings-outline" size={24} color="#fff" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Navigation Tabs */}
//       <View style={styles.tabsContainer}>
//         <TouchableOpacity style={styles.tabButton}>
//           <Text style={styles.tabText}>Contests</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.tabButton}>
//           <Text style={styles.tabText}>My Contests</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.tabButton}>
//           <Text style={styles.tabText}>Teams</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.tabButton}>
//           <Text style={styles.tabText}>Stats</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Filter Section */}
//       <View style={styles.filterContainer}>
//         <Switch value={isEnabled} onValueChange={() => setIsEnabled(!isEnabled)} />
//         <TouchableOpacity style={styles.filterButton}>
//           <Text style={styles.filterText}>Entry</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.filterButton}>
//           <Text style={styles.filterText}>Spots</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.filterButton}>
//           <Text style={styles.filterText}>Prize Pool</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={styles.filterButton}>
//           <Text style={styles.filterText}>% Winners</Text>
//         </TouchableOpacity>
//         <TouchableOpacity>
//           <Ionicons name="filter" size={20} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.divider} />

//       {/* Mega Contest Section */}
//       <Text style={styles.sectionTitle}>Mega Contest</Text>
//       <View style={styles.contestBox}>
//         <View style={styles.contestHeader}>
//           <BadgeCheck size={20} color="green" />
//           <Text style={styles.contestHeaderText}>Guaranteed Prize Pool</Text>
//         </View>
//         <Text style={styles.prizeAmount}>¥500k</Text>
//         <TouchableOpacity style={styles.entryFeeButton}>
//           <Text style={styles.entryFeeText}>¥100</Text>
//         </TouchableOpacity>
//         <View style={styles.spotsInfo}>
//           <Text style={styles.leftSpots}>4,543 Left</Text>
//           <Text style={styles.totalSpots}>6,802 Spots</Text>
//         </View>
//         <ProgressBar progress={0.5} color="#00FF00" style={styles.progressBar} />
//         <View style={styles.rankInfo}>
//           <Ionicons name="trophy" size={20} color="#FFD700" />
//           <Text style={styles.rankText}>¥80,000</Text>
//           <Text style={styles.percentText}>61%</Text>
//           <Text style={styles.uptoText}>Upto 11</Text>
//         </View>
//       </View>
//     </View>
//   );
// };

// export default ContestPage;

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: "#1E1E2C", paddingTop: 40 },
//     header: {
//       flexDirection: "row",
//       justifyContent: "space-between",
//       alignItems: "center",
//       padding: 15,
//       backgroundColor: "#00FFFF",
//     },
//     backButton: { flexDirection: "row", alignItems: "center" },
//     headerText: { fontSize: 18, color: "#fff", marginLeft: 5, fontWeight: "bold" },
//     timer: { fontSize: 16, color: "#fff", fontWeight: "bold", marginTop: 5 ,paddingLeft: 30},
//     walletContainer: { flexDirection: "row", alignItems: "center" },
//     walletText: { fontSize: 16, color: "#fff", marginHorizontal: 5 },
//     addButton: {
//       backgroundColor: "#fff",
//       padding: 4,
//       borderRadius: 5,
//       marginHorizontal: 5,
//     },
//     tabsContainer: {
//       flexDirection: "row",
//       justifyContent: "space-around",
//       backgroundColor: "#00FFFF",
//       paddingVertical: 10,
//     },
//     tabButton: { padding: 10 },
//     tabText: { fontSize: 16, fontWeight: "bold", color: "#fff" },
//     filterContainer: {
//       flexDirection: "row",
//       alignItems: "center",
//       justifyContent: "space-around",
//       padding: 10,
//     },
//     filterButton: {
//       backgroundColor: "#333",
//       padding: 8,
//       borderRadius: 10,
//     },
//     filterText: { color: "#fff", fontSize: 14 },
//     divider: { height: 1, backgroundColor: "#fff", marginVertical: 10 },
//     sectionTitle: { fontSize: 18, color: "#fff", fontWeight: "bold", padding: 10 },
//     contestBox: {
//       backgroundColor: "#2A2A3A",
//       padding: 15,
//       borderRadius: 10,
//       marginHorizontal: 10,
//     },
//     contestHeader: { flexDirection: "row", alignItems: "center" },
//     contestHeaderText: { color: "#fff", marginLeft: 5, fontSize: 14 },
//     prizeAmount: { fontSize: 56, color: "#fff", fontWeight: "bold", marginVertical: 5 },
//     entryFeeButton: {
//       backgroundColor: "#00FFFF",
//       padding: 8,
//       borderRadius: 5,
//       alignSelf: "flex-end",
//     },
//     entryFeeText: { fontSize: 14, color: "#000", fontWeight: "bold" },
    
//     /* 🔹 Newly Added Styles */
//     spotsInfo: {
//       flexDirection: "row",
//       justifyContent: "space-between",
//       marginBottom: 5,
//     },
//     leftSpots: {
//       fontSize: 14,
//       color: "#FFA500", // Orange
//       fontWeight: "bold",
//     },
//     totalSpots: {
//       fontSize: 14,
//       color: "#fff",
//       fontWeight: "bold",
//     },
//     progressBar: { 
//       height: 12, 
//       marginVertical: 10, 
//       borderRadius: 10,  // Rounded edges 
//     },
//     rankInfo: { 
//       flexDirection: "row", 
//       alignItems: "center", 
//       marginTop: 10 
//     },
//     rankText: { 
//       fontSize: 16, 
//       color: "#FFD700", // Gold
//       fontWeight: "bold", 
//       marginLeft: 5 
//     },
//     percentText: { 
//       fontSize: 14, 
//       color: "#fff", 
//       marginLeft: 10 
//     },
//     uptoText: { 
//       fontSize: 14, 
//       color: "#aaa", 
//       marginLeft: 10 
//     },
//   });

  






import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { AntDesign, Foundation, Ionicons } from "@expo/vector-icons";
import { BadgeCheck, TrendingUp } from "lucide-react-native";
import { Switch } from "react-native";
import { router } from "expo-router";

const ContestScreen = () => {
  const [timeLeft, setTimeLeft] = useState(38 * 60 + 42);
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  const [selectedTab, setSelectedTab] = useState("Contests");

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${minutes}m ${sec}s`;
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ backgroundColor: "#00FFFF", padding: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <TouchableOpacity onPress={() => router.push("/Matches")} style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="arrow-back" size={24} color="black" />
          <View>
            <Text style={{ fontSize: 18, marginLeft: 5 }}>YG Vs HT</Text>
            <Text style={{ fontSize: 16 }}>{formatTime(timeLeft)}</Text>
          </View>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="wallet-outline" size={24} color="black" />
          <Text style={{ marginHorizontal: 5 }}>0 yen</Text>
          <TouchableOpacity>
            <Ionicons name="add-circle" size={24} color="black" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color="black" style={{ marginLeft: 10 }} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-around", paddingVertical: 10, backgroundColor: "#f5f5f5" }}>
        {["Contests", "My Contests", "Teams"].map((tab, index) => (
          <TouchableOpacity key={index} onPress={() => setSelectedTab(tab)}>
            <Text style={{ fontSize: 16, fontWeight: "bold", color: selectedTab === tab ? "blue" : "black" }}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Conditionally Render Content */}
      {selectedTab === "Contests" && (
        <View>

      {/* <View style={{ flexDirection: "row", justifyContent: "space-around", paddingVertical: 10, backgroundColor: "#f5f5f5" }}>
        {['Contests', 'My Contests', 'Teams', 'Stats'].map((tab, index) => (
          <TouchableOpacity key={index}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View> */}

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", margin: 10 }}>
  <Switch
    trackColor={{ false: "#767577", true: "#34C759" }}
    thumbColor={isEnabled ? "#fff" : "#f4f3f4"}
    onValueChange={toggleSwitch}
    value={isEnabled}
  />
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    {["Entry", "Spots", "Prizepool", "%Winners"].map((item, index) => (
      <TouchableOpacity key={index} style={{ marginHorizontal: 5, backgroundColor: "#eee", padding: 5, borderRadius: 5 }}>
        <Text>{item}</Text>
      </TouchableOpacity>
    ))}
    <Foundation name="filter" size={24} color="black" style={{ marginLeft: 5 }} />
  </View>
</View>
<View style={{ height: 1, backgroundColor: "#ccc", marginVertical: 10 }} />


      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Mega Contest</Text>

      {/* Individual Contest Boxes */}
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <TouchableOpacity onPress={() => router.push("/ygvsht")}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BadgeCheck size={20} color="green" />
          <Text style={{ marginLeft: 5 }}>Guaranteed plus</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥500k</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥100</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>4,543 Left</Text>
          <Text>6,802 spots</Text>
        </View>
        <View style={{ height: 6, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "30%", backgroundColor: "blue", height: "100%" }} />
        </View>
        </TouchableOpacity>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥80,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>61%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{marginLeft: 10 }}>upto 11</Text>
       <Text style={{ marginLeft: 40 }}></Text>
       <TrendingUp size={20} color="black" />
       <Text style={{ fontWeight: "bold" }}>¥2 Million</Text>
       <TouchableOpacity>
            <Ionicons name="chevron-down" size={18} color="black"  />
            
          </TouchableOpacity>
          
     </View>
      </View>

      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BadgeCheck size={20} color="green" />
          <Text style={{ marginLeft: 5 }}>Guaranteed prize pool</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥800k</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥100</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>8,453 Left</Text>
          <Text>12,387 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "50%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥80,000</Text>
       <Ionicons name="trophy" size={20} color="gold"/>
       <Text style={{ marginLeft: 10 }}>61%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Trending Now</Text>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BadgeCheck size={20} color="green" />
          <Text style={{ marginLeft: 5 }}>Guaranteed prize pool</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥1M</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥100</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>10,000 Left</Text>
          <Text>15,000 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "50%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥80,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>61%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Only for Beginners</Text>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TrendingUp size={20} color="black" />
        <Text style={{marginLeft: 5}}>Flexible Prize Pool</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥1000</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥75</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>12 Left</Text>
          <Text>12 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "50%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥1000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>67%</Text>
       <Text style={{ marginLeft: 10 }}></Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text >upto 11</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Multiplier contests</Text>
      <Text style={{ fontSize: 14,  marginLeft: 140 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TrendingUp size={20} color="black" />
        <Text style={{marginLeft: 5}}>Flexible Prize Pool</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥300k</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥25000</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>6 Left</Text>
          <Text>7 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "10%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥100,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>29%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>2X Winnings</Text>
      <Text style={{ fontSize: 14,  marginLeft: 195 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <TrendingUp size={20} color="black" />
        <Text style={{marginLeft: 5}}>Flexible Prize Pool</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥10000</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥500</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>7 Left</Text>
          <Text>21 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "60%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥1000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>29%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>High Entry = High Rewards</Text>
      <Text style={{ fontSize: 14,  marginLeft: 65 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <Text>Flexible Prize Pool</Text>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥67,500</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥25000</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>3 Left</Text>
          <Text>3 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "0%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥67,500</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>29%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Big Winnings</Text>
      <Text style={{ fontSize: 14,  marginLeft: 185 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <Text>Flexible Prize Pool</Text>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥100,000</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥3,999</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>30 Left</Text>
          <Text>23 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "20%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥10,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>33%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 6</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Winner Takes All</Text>
      <Text style={{ fontSize: 14,  marginLeft: 155 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
        <Text>Prize Pool</Text>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>¥10,000</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>¥2,999</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>4 Left</Text>
          <Text>4 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "0%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥10,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>25%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text style={{ marginLeft: 10 }}>upto 11</Text>
     </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center"}}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Practice Contests</Text>
      <Text style={{ fontSize: 14,  marginLeft: 155 }}>View All ›</Text>
      </View>
      <View style={{ backgroundColor: "#fff", margin: 10, padding: 15, borderRadius: 10, elevation: 2 }}>
      <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BadgeCheck size={20} color="green" />
          <Text style={{ marginLeft: 5 }}>Guaranteed</Text>
        </View>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>Practice Contest</Text>
        <TouchableOpacity style={{ backgroundColor: "#00FFFF", padding: 5, borderRadius: 5, alignSelf: "flex-end" }}>
          <Text>JOIN</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text>2 Left</Text>
          <Text>4 spots</Text>
        </View>
        <View style={{ height: 10, backgroundColor: "#ddd", borderRadius: 5, marginVertical: 5, overflow: "hidden" }}>
          <View style={{ width: "50%", backgroundColor: "blue", height: "100%" }} />
        </View>
        {/* 1st Place */}
        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>Glory awaits!</Text>
     </View>
      </View>

      <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 10, backgroundColor: "#00FFFF", borderRadius: 5, marginLeft: 95, marginRight: 95 }}
        >
          {/* <Entypo name="new-message" size={20} color="white" /> */}
          <Text style={{ color: "black", fontWeight: "bold", marginLeft: 5 }}>View All 104 Contests</Text>
        </TouchableOpacity>
        <Text style={{ marginTop: 5 }}></Text>
        </View>
      )}

      {selectedTab === "My Contests" && (
        <View style={{ alignItems: "center", marginTop: 20 }}>
          <Image source={require("../../assets/chat/baseball.jpg")} style={{ width: 300, height: 300 }} />
          <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>You haven't joined a contest yet!</Text>
          <Text style={{ fontSize: 14, color: "grey", textAlign: "center", marginTop: 5 }}>Find a contest to join and start winning</Text>
          <TouchableOpacity onPress={() => setSelectedTab("Contests")} style={{ marginTop: 10, backgroundColor: "#007bff", padding: 10, borderRadius: 5 }}>
            <Text style={{ color: "white", fontWeight: "bold" }}>JOIN A CONTEST</Text>
          </TouchableOpacity>
        </View>
      )}

      {selectedTab === "Teams" && (
        <View style={{ alignItems: "center", marginTop: 70 }}>
          <Image source={require("../../assets/chat/stadium1.jpg")} style={{ width: 300, height: 300, borderRadius: 50}} />
          <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>You haven't joined a contest yet!</Text>
          <Text style={{ fontSize: 14, color: "grey", textAlign: "center", marginTop: 5 }}>Find a contest to join and start winning</Text>
          <TouchableOpacity onPress={() => router.push("/teampoints")} style={{ marginTop: 10, backgroundColor: "#007bff", padding: 10, borderRadius: 5, flexDirection: "row" }}>
            {/* <AntDesign name="pluscircleo" size={24} color="#fff" /> */}
            <Text style={{ marginLeft: 5 }}></Text>
            <Text style={{ color: "white", fontWeight: "bold" }}>Create a Team</Text>
          </TouchableOpacity>
        </View>
      )}

    </ScrollView>
  );
};

export default ContestScreen;
