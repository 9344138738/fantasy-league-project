// import React, { useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
// import { ProgressBar } from "react-native-paper";
// import { BadgeCheck, TrendingUp, Wallet, Plus, Settings, Trophy, ChevronDown, X } from "lucide-react-native";

// const ContestPage = () => {
//   const [timeLeft, setTimeLeft] = useState(2322); // 38m 42s in seconds
//   const [activeTab, setActiveTab] = useState("Winnings");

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
//     <ScrollView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity>
//           <Text>{"< Back"}</Text>
//         </TouchableOpacity>
//         <Text style={styles.title}>YG VS HT</Text>
//         <Text>{formatTime(timeLeft)}</Text>
//         <View style={styles.walletContainer}>
//           <Wallet size={20} />
//           <Text style={styles.walletText}>0 yen</Text>
//           <Plus size={20} />
//           <Settings size={20} style={styles.iconSpacing} />
//         </View>
//       </View>

//       {/* Info Section */}
//       <View style={styles.infoSection}>
//         <View style={styles.infoItem}>
//           <BadgeCheck size={20} />
//           <Text style={styles.infoText}>Guaranteed <Text style={styles.boldText}>plus</Text> prize pool</Text>
//         </View>
//         <View style={styles.infoItem}>
//           <TrendingUp size={20} />
//           <Text style={styles.infoText}>Max prize pool</Text>
//         </View>
//       </View>

//       <View style={styles.prizeRow}>
//         <Text style={styles.prizeAmount}>¥300k</Text>
//         <Text style={styles.prizeAmount}>¥500k</Text>
//       </View>
//       <View style={styles.spotRow}>
//         <Text>39,517 Left</Text>
//         <Text>48,262 Spots</Text>
//       </View>

//       <ProgressBar progress={0.5} color="#00FFFF" style={styles.progressBar} />

//       {/* Join Button */}
//       <TouchableOpacity style={styles.joinButton}>
//         <Text>JOIN <Text style={styles.strikeText}>¥100</Text> ¥1</Text>
//       </TouchableOpacity>

//       {/* Prize Info */}
//       <View style={styles.prizeInfoRow}>
//         <View style={styles.infoItem}>
//           <Trophy size={20} />
//           <Text style={styles.boldText}>¥100,000</Text>
//           <Text style={styles.infoText}>58%</Text>
//           <Text style={styles.infoText}>20</Text>
//         </View>
//         <View style={styles.infoItem}>
//           <TrendingUp size={20} />
//           <Text style={styles.infoText}>¥500K</Text>
//           <ChevronDown size={20} />
//         </View>
//       </View>

//       <View style={styles.noticeBox}>
//         <Text>Earn coin (coin) for every ¥100 spent on a contest entry</Text>
//         <X size={20} />
//       </View>

//       {/* Tabs */}
//       <View style={styles.tabContainer}>
//         {['Winnings', 'Leaderboard'].map((tab) => (
//           <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
//             <Text style={activeTab === tab ? styles.activeTab : styles.inactiveTab}>{tab}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       {activeTab === "Winnings" ? (
//         <View>
//           <Text>Rank | Winnings</Text>
//           {["1 | ¥300k", "2 | ¥100k", "#3-4 | ¥100k", "#5-6 | ¥70k", "#7-9 | ¥30k", "#10-13 | ¥20k", "#14-18 | ¥5k", "#19-24 | ¥1000", "#25-31 | ¥900", "#32-39 | ¥800", "#40-48 | ¥750", "#49-77 | ¥600", "#78-95 | ¥500", "#96-120 | ¥300", "#121-160 | ¥200", "#160-39,517 | ¥50"].map((item, index) => (
//             <Text key={index}>{item}</Text>
//           ))}
//         </View>
//       ) : (
//         <View>
//           <Text>Be the first in your network to join this contest</Text>
//           {[...Array(10)].map((_, index) => (
//             <Text key={index}>testuser{index + 1}</Text>
//           ))}
//         </View>
//       )}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, backgroundColor: "white" },
//   header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 16 },
//   title: { fontSize: 18, fontWeight: "bold" },
//   walletContainer: { flexDirection: "row", alignItems: "center" },
//   walletText: { marginHorizontal: 8 },
//   iconSpacing: { marginLeft: 12 },
//   infoSection: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8 },
//   infoItem: { flexDirection: "row", alignItems: "center" },
//   infoText: { marginLeft: 8 },
//   boldText: { fontWeight: "bold" },
//   prizeRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8 },
//   prizeAmount: { fontSize: 20, fontWeight: "bold" },
//   spotRow: { flexDirection: "row", justifyContent: "space-between", paddingBottom: 8 },
//   progressBar: { height: 8, borderRadius: 4 },
//   joinButton: { backgroundColor: "#00FFFF", paddingVertical: 8, borderRadius: 8, alignItems: "center", marginVertical: 16 },
//   strikeText: { textDecorationLine: "line-through" },
//   prizeInfoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
//   noticeBox: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#FFEB3B", padding: 8, marginVertical: 12 },
//   tabContainer: { flexDirection: "row", justifyContent: "space-around", borderBottomWidth: 1, paddingBottom: 8 },
//   activeTab: { fontWeight: "bold" },
//   inactiveTab: {},
// });

// export default ContestPage;




import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { ProgressBar } from "react-native-paper";
import { ChevronLeft, BadgeCheck, TrendingUp, Settings, Trophy, ChevronDown, X, UsersRound, Download } from "lucide-react-native";
import { Ionicons, Entypo } from "@expo/vector-icons";
import { router } from "expo-router";

const ContestPage = () => {
  const [timeLeft, setTimeLeft] = useState(2322); // 38m 42s in seconds
  const [activeTab, setActiveTab] = useState("Winnings");

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header Section */}
      <View style={{ backgroundColor: "#00FFFF", padding: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }}>
                <TouchableOpacity onPress={() => router.push("/insidematch")}>
                <Ionicons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
                <View>
                  <Text style={{ fontSize: 18, marginLeft: 5 }}>YG Vs HT</Text>
                  <Text style={{ fontSize: 16, marginLeft: 5 }}>{formatTime(timeLeft)}</Text>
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

      {/* Info Section */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BadgeCheck size={20}  color="#2bf141"/>
          <Text style={{ marginLeft: 6 }}>Guaranteed <Text style={{ fontWeight: "bold" }}>𝔭𝔩𝔲𝔰</Text> prize pool</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TrendingUp size={20} color="black"/>
          <Text style={{ marginRight: 6 }}>Max prize pool</Text>
        </View>
      </View>

      {/* Prize Pool Section */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginLeft:10}}>¥300k</Text>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginRight:10}}>¥500k</Text>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
        <Text style={{ marginLeft:10}}>39,517 Left</Text>
        <Text style={{ marginRight:10}}>48,262 Spots</Text>
      </View>
      <ProgressBar progress={0.5} color="#00FFFF" style={{ height: 6, borderRadius: 6 , marginLeft:10, marginRight:10}} />

      {/* Join Button */}
      <TouchableOpacity style={{ backgroundColor: "#00CCCC", padding: 12, borderRadius: 6, alignItems: "center", marginVertical: 12, marginLeft:10, marginRight:10 }}>
        <Text style={{ color: "white", fontWeight: "bold" }}>JOIN <Text style={{ textDecorationLine: "line-through" }}>¥100</Text> ¥1</Text>
      </TouchableOpacity>
      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
       <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>¥80,000</Text>
       <Ionicons name="trophy" size={20} color="gold" />
       <Text style={{ marginLeft: 10 }}>61%</Text>
       <Text style={{ marginLeft: 10 }}>Ⓜ️</Text>
       <Text>upto 11</Text>
       <Text style={{ marginLeft: 110 }}></Text>
       <TrendingUp size={20} color="black" />
       <Text style={{ fontWeight: "bold", marginLeft: 2}}>¥500K</Text>
       <TouchableOpacity>
            <Ionicons name="chevron-down" size={18} color="black"  />
          </TouchableOpacity>
     </View>

      

        <View style={{flexDirection: "row"}}>
        
        <Text style={{marginLeft:10}}>Earn 🟡 for every ¥100 spent on a contest entry</Text>
        <Text style={{marginLeft: 55}}></Text>
        <X size={20} color="black" />
        </View>
        

      {/* Tabs */}
      <View style={{ flexDirection: "row", justifyContent: "center", marginBottom: 10 }}>
        {["Winnings", "Leaderboard"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={{
              padding: 10,
              borderRadius: 6,
              backgroundColor: activeTab === tab ? "#00CCCC" : "#f0f0f0",
              marginHorizontal: 5,
            }}
          >
            <Text style={{ color: activeTab === tab ? "white" : "black", fontWeight: "bold" }}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      

      {/* Winnings Tab */}
      {activeTab === "Winnings" ? (
        <View>
          {[
            "1 | ¥300k",
            "𝟏𝐬𝐭 𝐩𝐫𝐢𝐳𝐞 will increase When Total spots increase ⬆|",
            "2 | ¥100k",
            "#3-4 | ¥100k",
            "#5-6 | ¥70k",
            "#7-9 | ¥30k",
            "#10-13 | ¥20k",
            "#14-18 | ¥5000k",
            "#19-24 | ¥1000",
            "#25-31 | ¥900",
            "#32-39 | ¥800",
            "#40-48 | ¥750",
            "#49-77 | ¥600",
            "#78-95 | ¥500",
            "#96-120 | ¥300",
            "#121-160 | ¥200",
            "#160-39,517 | ¥50",
          ].map((item, index) => {
            const [rank, prize] = item.split("|");
            return (
              <View key={index} style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: "#ccc", marginLeft:10, marginRight: 10 }}>
                <Text style={{ fontWeight: "bold" }}>{rank.trim()}</Text>
                <Text style={{ fontWeight: "bold", color: "#00CCCC" }}>{prize.trim()}</Text>
              </View>
            );
          }
        )}
        </View>
      ) : (
        <View>
            <View style={{flexDirection:"row"}}>
          <Text style={{ marginBottom: 4, marginLeft: 5 }}>Be the first in your network to join this contest</Text>
          <Text style={{ marginLeft: 40 }}></Text>
          <UsersRound size={20}  color="black"/>
          <Text style={{ marginLeft: 5 }}></Text>
          <Download size={20}  color="black"/>
          </View>
          

          <View style={{flexDirection:"row"}}>
          <Text style={{ marginLeft: 5 }}>All Teams(678)</Text>
          </View>
          
          
          {[...Array(10)].map((_, index) => (
            <View key={index} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 6, marginLeft:10}}>
              <Image source={require("../../assets/chat/profile.jpg")} style={{ width: 42, height: 42, borderRadius: 26, marginRight: 8 }} />
              <Text>Testuser_{index + 1}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

export default ContestPage;
