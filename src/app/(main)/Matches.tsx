import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Bell, Shirt } from "lucide-react-native";
import { Ionicons} from "@expo/vector-icons";
import { router } from "expo-router";

const Matches = () => {
  const [selectedTab, setSelectedTab] = useState("Matches");
  const [selectedSubTab, setSelectedSubTab] = useState("Upcoming");

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={{ backgroundColor: "#00FFFF", padding: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="menu" size={28} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Matches</Text>
        <View style={{ width: 50 }} />
      </View>
      
      {/* Matches & My Matches Tabs */}
      <View style={{ flexDirection: "row", margin: 10, borderRadius: 10, overflow: "hidden", backgroundColor: "#ddd" }}>
         {['Matches', 'My Matches'].map(tab => (
          <TouchableOpacity 
            key={tab}
            onPress={() => setSelectedTab(tab)}
            style={{ flex: 1, padding: 10, backgroundColor: selectedTab === tab ? "#bbb" : "#ddd", alignItems: "center" }}>
            <Text style={{ fontWeight: "bold" }}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {selectedTab === "Matches" ? (
        <View style={{ margin: 10 }}>
          {/* Upcoming Matches Header */}
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10 }}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>Upcoming Matches</Text>
            <View style={{ backgroundColor: "orange", padding: 5, borderRadius: 5, flexDirection: "row", alignItems: "center", paddingLeft: 10}}>
              <Text>🏷️</Text>
              <Text style={{ fontWeight: "bold", color: "white" }}>97%</Text>
            </View>
          </View>
          
          {/* Match Cards */}
          {[ 
            { time: "1h 13m", startTime: "03:45 PM", prize: "Mega ¥500k", lineup: true }, 
            { time: "Tomorrow", startTime: "04:55 PM", prize: "Mega ¥2 mil+", lineup: false },
            { time: "Tomorrow", startTime: "11:20 AM", prize: "Mega ¥4 mil+", lineup: false, starPlayer: "💎Shohei Ohtani" }
          ].map((match, index) => (
            <View key={index} style={{ backgroundColor: "#fff", padding: 10, borderRadius: 10, marginVertical: 5, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>
              {/* League Header */}
              <TouchableOpacity onPress={() => router.push("/insidematch")}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#ddd", paddingBottom: 5 }}>
                <Text style={{ fontWeight: "bold" }}>Pacific League</Text>
                {match.lineup ? <View style={{ backgroundColor: "lightgreen", padding: 5, borderRadius: 5, flexDirection: "row", alignItems: "center" }}>
                  <Shirt size={16} color="white" />
                  <Text style={{ marginLeft: 5, fontWeight: "bold", color: "white" }}>Lineups Out</Text>
                </View> : <Shirt size={16} color="grey" />}
                
              </View>
              
              
              {/* Team Info */}
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10 }}>
                <View style={{ alignItems: "center" }}>
                  {/* <Image source={{ uri: "left_team_image_url" }} style={{ width: 40, height: 40, borderRadius: 20 }} /> */}
                  <Image source={require("../../assets/chat/yomurigaints.jpg")} style={{ width: 40, height: 40, borderRadius: 20 }} />
                  <Text style={{ fontWeight: "bold" }}>Yoimuri Gaints</Text>
                </View>
                <View style={{ alignItems: "center" }}>
                  <Text style={{ backgroundColor: "red", padding: 5, borderRadius: 5, color: "white" }}>{match.time}</Text>
                  <Text>{match.startTime}</Text>
                </View>
                <View style={{ alignItems: "center" }}> 
                  {/* <Image source={{ uri: "right_team_image_url" }} style={{ width: 40, height: 40, borderRadius: 20 }} /> */}
                  <Image source={require("../../assets/chat/hanshintigers.jpg")} style={{ width: 40, height: 40, borderRadius: 20 }} />
                  <Text style={{ fontWeight: "bold" }}>Hanshin Tigers</Text>
                </View>
              </View>
              
              {/* Prize & Notification */}
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: "#ddd", paddingTop: 5 }}>
                <View style={{ backgroundColor: "orange", padding: 5, borderRadius: 5 }}>
                  <Text style={{ fontWeight: "bold", color: "white" }}>{match.prize}</Text>
                </View>
                <Bell size={20} />
                <Text>🔔</Text>
              </View>
              </TouchableOpacity>
              
              {match.starPlayer && (
                <View style={{ flexDirection: "row", alignItems: "center", marginTop: 5, justifyContent: "center" }}>
                  {/* <Star size={16} color="gold" /> */}
                  <Text style={{ marginLeft: 5, fontWeight: "bold" }}>{match.starPlayer}</Text>
    
                </View>
              )}
            </View>
          ))}
        </View>
      ) : (
        <View style={{ margin: 10 }}>
          {/* My Matches Sub-tabs */}
          <View style={{ flexDirection: "row", borderRadius: 10, overflow: "hidden", backgroundColor: "#ddd" }}>
            {['Upcoming', 'Live', 'Completed'].map(tab => (
              <TouchableOpacity
                key={tab}
                onPress={() => setSelectedSubTab(tab)}
                style={{ flex: 1, padding: 10, backgroundColor: selectedSubTab === tab ? "#bbb" : "#ddd", alignItems: "center" }}>
                <Text style={{ fontWeight: "bold" }}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {selectedSubTab !== "Completed" ? (
            <View style={{ alignItems: "center", marginTop: 20 }}>
              <Image source={require("../../assets/chat/baseball.jpg")} style={{ width: 300, height: 300 }} />
              <Text style={{ fontSize: 16, fontWeight: "bold", marginTop: 10 }}>You haven't joined any upcoming contests</Text>
              <Text style={{ fontSize: 14, color: "grey", textAlign: "center", marginTop: 5 }}>Join Contests for any of the upcoming matches</Text>
              <TouchableOpacity onPress={() => setSelectedTab("Matches")} style={{ marginTop: 10, backgroundColor: "#007bff", padding: 10, borderRadius: 5 }}>
                <Text style={{ color: "white", fontWeight: "bold" }}>View Upcoming Matches</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={{ marginTop: 20, backgroundColor: "#f8f8f8", padding: 15, borderRadius: 10, shadowColor: "#000", shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 5, elevation: 3 }}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 5 }}>
                <Text style={{ color: "grey" }}>Japan vs Korea</Text>
                <Text>22 Jan, 17:00 PM</Text>
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={{ alignItems: "center" }}>
                  <Image source={{ uri: "https://imgur.com/45tMsg8.jpg" }} style={{ width: 40, height: 40, borderRadius: 20 }} />
                  <Text style={{ fontWeight: "bold" }}>JPN</Text>
                </View>
                <Text style={{ color: "red" }}>Completed</Text>
                <View style={{ alignItems: "center" }}>
                  <Image source={{ uri: "https://imgur.com/IIFglsZ.jpg" }} style={{ width: 40, height: 40, borderRadius: 20 }} />
                  <Text style={{ fontWeight: "bold" }}>Korea</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
                <Text>Japan</Text>
                <Text>Korea</Text>
              </View>
              <View style={{ marginTop: 5 }}>
                <Text>1 Team . 1 Contest</Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

export default Matches;



