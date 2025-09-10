// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   ScrollView,
//   StyleSheet
// } from "react-native";

// const CreateTeamScreen = () => {
//   const [selectedTab, setSelectedTab] = useState("OF");
//   const [timer, setTimer] = useState(38 * 60 + 42); // 38m 42s in seconds

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTimer((prev) => (prev > 0 ? prev - 1 : 0));
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const formatTime = (seconds) => {
//     const minutes = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${minutes}m ${secs}s`;
//   };

//   const renderPlayers = () => {
//     const players = [
//       { name: "Player 1", selectedBy: "95.46%", team: "YG", points: 31.7, credits: 10.0 },
//       { name: "Player 2", selectedBy: "21.6%", team: "GT", points: 21.9, credits: 7.5 },
//       { name: "Player 3", selectedBy: "8.68%", team: "YG", points: 18.7, credits: 9.5 },
//       { name: "Player 4", selectedBy: "2.2%", team: "YG", points: 6, credits: 7.5 },
//       { name: "Player 5", selectedBy: "46.62%", team: "GT", points: 2, credits: 9.5 },
//     ];

//     return players.map((player, index) => (
//       <View key={index} style={styles.playerRow}>
//         <Image source={require("../../assets/chat/flagofjapan.jpg")} style={styles.playerImage} />
//         <Text>{player.name}</Text>
//         <Text>{player.selectedBy}</Text>
//         <Text>{player.team}</Text>
//         <Text>{player.points}</Text>
//         <Text style={{ color: "green" }}>{player.credits}</Text>
//         <TouchableOpacity>
//           <Text style={{ color: "green" }}>+</Text>
//         </TouchableOpacity>
//       </View>
//     ));
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity><Text>Back</Text></TouchableOpacity>
//         <Text style={styles.title}>Create Team</Text>
//         <Text>{formatTime(timer)}</Text>
//         <View style={styles.pointsContainer}><Text>Points</Text></View>
//       </View>
//       <View style={styles.profileRow}>
//         <Image source={require("../../assets/chat/flagofkorea.jpg")} style={styles.profileImage} />
//         <Text>YG</Text>
//         <Text>0 - 0</Text>
//         <Text>HT</Text>
//         <Image source={require("../../assets/chat/profile.jpg")} style={styles.profileImage} />
//       </View>
//       <View style={styles.selectionRow}>
//         <Text>0/8</Text>
//         <View style={styles.smallBoxes}>
//           {[...Array(8)].map((_, index) => (
//             <View key={index} style={styles.box} />
//           ))}
//         </View>
//         <Text>X</Text>
//       </View>
//       <Text>Pick max 5 players from one team</Text>
//       <Text>Credits Left: 100</Text>
//       <View style={styles.tabs}>
//         {['OF', 'IF', 'P', 'C'].map((tab) => (
//           <TouchableOpacity key={tab} onPress={() => setSelectedTab(tab)}>
//             <Text style={selectedTab === tab ? styles.activeTab : styles.inactiveTab}>{tab}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>
//       <Text>{selectedTab === "OF" ? "Select at least 2 Out-Fielder" : `Select at least 1 ${selectedTab}`}</Text>
//       <View>{renderPlayers()}</View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10 },
//   header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
//   title: { fontWeight: "bold", fontSize: 18 },
//   pointsContainer: { borderRadius: 20, borderWidth: 1, padding: 5 },
//   profileRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
//   profileImage: { width: 40, height: 40, borderRadius: 20 },
//   selectionRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
//   smallBoxes: { flexDirection: "row" },
//   box: { width: 10, height: 10, backgroundColor: "gray", margin: 2 },
//   tabs: { flexDirection: "row", justifyContent: "space-around", marginTop: 10 },
//   activeTab: { fontWeight: "bold", color: "blue" },
//   inactiveTab: { color: "gray" },
//   playerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 10, borderBottomWidth: 1 },
//   playerImage: { width: 30, height: 30, borderRadius: 15 }
// });

// export default CreateTeamScreen;






// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// const players = [
//   { id: 1, name: 'Player 1', selectedBy: '95.46%', team: 'YG', points: 31.7, credits: 10.0 },
//   { id: 2, name: 'Player 2', selectedBy: '21.6%', team: 'GT', points: 21.9, credits: 7.5 },
//   { id: 3, name: 'Player 3', selectedBy: '8.68%', team: 'YG', points: 18.7, credits: 9.5 },
//   { id: 4, name: 'Player 4', selectedBy: '2.2%', team: 'YG', points: 6.0, credits: 7.5 },
//   { id: 5, name: 'Player 5', selectedBy: '46.62%', team: 'GT', points: 2.0, credits: 9.5 },
//   { id: 6, name: 'Player 6', selectedBy: '26.98%', team: 'GT', points: 0.0, credits: 7.5 },
//   { id: 7, name: 'Player 7', selectedBy: '2.39%', team: 'GT', points: 0.0, credits: 15.0 },
//   { id: 8, name: 'Player 8', selectedBy: '1.1%', team: 'YG', points: 0.0, credits: 10.0 },
//   { id: 9, name: 'Player 9', selectedBy: '0.86%', team: 'YG', points: 0.0, credits: 8.2 },
//   { id: 10, name: 'Player 10', selectedBy: '4.5%', team: 'GT', points: 12.4, credits: 6.8 }
// ];

// const CreateTeamScreen = () => {
//   const [selectedPlayers, setSelectedPlayers] = useState([]);

//   const togglePlayerSelection = (id) => {
//     setSelectedPlayers((prev) => {
//       if (prev.includes(id)) {
//         return prev.filter((playerId) => playerId !== id);
//       } else if (prev.length < 8) {
//         return [...prev, id];
//       }
//       return prev;
//     });
//   };

//   return (
//     <View style={{ padding: 16 }}>
//       {/* Header */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
//         <TouchableOpacity>
//           <Ionicons name="arrow-back" size={24} color="black" />
//         </TouchableOpacity>
//         <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 16 }}>Create Team</Text>
//       </View>
//       <Text style={{ textAlign: 'center', marginBottom: 10 }}>00:15:32</Text>

//       {/* Selection Boxes */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
//         {[...Array(8)].map((_, index) => (
//           <View key={index} style={{ width: 30, height: 30, borderWidth: 1, backgroundColor: selectedPlayers.length > index ? 'blue' : 'white' }} />
//         ))}
//       </View>
//       <View style={{ height: 4, backgroundColor: 'black', marginBottom: 8 }} />

//       {/* Info Row */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
//         <Text>Pick max 5 players from one team</Text>
//         <Text>Credits Left: 100</Text>
//       </View>
//       <View style={{ height: 4, backgroundColor: 'black', marginBottom: 8 }} />

//       {/* Tabs */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
//         {['OF', 'IF', 'P', 'C'].map((tab) => (
//           <Text key={tab} style={{ fontWeight: 'bold' }}>{tab}</Text>
//         ))}
//       </View>
//       <View style={{ height: 4, backgroundColor: 'black', marginBottom: 8 }} />

//       <Text style={{ textAlign: 'center', marginBottom: 8 }}>Select at least 2 Out-Fielder</Text>

//       {/* Player List Header */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 8, backgroundColor: 'lightgray', marginBottom: 8 }}>
//         <Text style={{ flex: 2 }}>SELECTED BY</Text>
//         <Text style={{ flex: 1 }}>TEAM</Text>
//         <Text style={{ flex: 1 }}>POINTS</Text>
//         <Text style={{ flex: 1 }}>CREDITS</Text>
//       </View>

//       {/* Player List */}
//       <FlatList
//         data={players}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8, borderBottomWidth: 1 }}>
//             <Text style={{ flex: 2 }}>{item.selectedBy}</Text>
//             <Text style={{ flex: 1 }}>{item.team}</Text>
//             <Text style={{ flex: 1 }}>{item.points}</Text>
//             <Text style={{ flex: 1 }}>{item.credits}</Text>
//             <TouchableOpacity onPress={() => togglePlayerSelection(item.id)}>
//               <Ionicons
//                 name={selectedPlayers.includes(item.id) ? "remove-circle" : "add-circle"}
//                 size={24}
//                 color={selectedPlayers.includes(item.id) ? "red" : "green"}
//               />
//             </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default CreateTeamScreen;





import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const players = [
  { id: 1, name: 'Player 1', selectedBy: 'Sel by 95.4%', team: 'YG', points: 31.7, credits: 10.0, image: require('../../assets/chat/profile.jpg') },
  { id: 2, name: 'Player 2', selectedBy: 'Sel by 21.6%', team: 'GT', points: 21.9, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 3, name: 'Player 3', selectedBy: 'Sel by 18.6%', team: 'YG', points: 18.7, credits: 9.5, image: require('../../assets/chat/profile.jpg') },
  { id: 4, name: 'Player 4', selectedBy: 'Sel by 22.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 5, name: 'Player 5', selectedBy: 'Sel by 46.6%', team: 'GT', points: 2.0, credits: 9.5, image: require('../../assets/chat/profile.jpg') },
  { id: 6, name: 'Player 6', selectedBy: 'Sel by 22.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 7, name: 'Player 7', selectedBy: 'Sel by 21.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 8, name: 'Player 8', selectedBy: 'Sel by 32.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 9, name: 'Player 9', selectedBy: 'Sel by 25.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
  { id: 10, name: 'Player 10', selectedBy: 'Sel by 12.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
];

const tabs = [
  { key: 'OF', label: 'Select at least 2 Out-Fielder' },
  { key: 'IF', label: 'Select at least 2 In-Fielder' },
  { key: 'P', label: 'Select at least 1 Pitcher' },
  { key: 'C', label: 'Select at least 1 Catcher' }
];

const CreateTeamScreen = () => {
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [timer, setTimer] = useState(38 * 60 + 42);
  const [activeTab, setActiveTab] = useState('OF');

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}m ${seconds}s`;
  };

  const togglePlayerSelection = (id) => {
    setSelectedPlayers((prev) => {
      if (prev.includes(id)) {
        return prev.filter((playerId) => playerId !== id);
      } else if (prev.length < 8) {
        return [...prev, id];
      }
      return prev;
    });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
    <View style={{ padding: 16 }}>
      <View style={{ flexDirection: 'row',  }}>
        <TouchableOpacity onPress={() => router.push("/insidematch")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Create Team</Text>
        <Text style={{ textAlign: 'center', fontSize: 16, marginBottom: 10, marginRight: 50 }}>{formatTime(timer)}</Text>
        </View>
      <View style={{ borderBottomWidth: 2, marginBottom: 10 }} />
        <View style={{ width: 50, height: 30, borderRadius: 20, borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginLeft: 180 }}>
          <Text>Points</Text>
        </View>
      </View>

       {/* Profile Row */}
       <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
         <Image source={require('../../assets/chat/yomurigaints.jpg')} style={{ width: 40, height: 40, borderRadius: 20 }} />
         <Text style={{ marginHorizontal: 10, fontSize: 20 }}>YG</Text>
         <Text style={{ fontWeight: 'bold' }}>0 - 0</Text>
         <Text style={{ marginHorizontal: 10, fontSize: 20}}>HT</Text>
         <Image source={require('../../assets/chat/hanshintigers.jpg')} style={{ width: 40, height: 40, borderRadius: 20 }} />
       </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ fontSize: 16 }}>0/8</Text>
        <View style={{ flexDirection: 'row' }}>
          {[...Array(8)].map((_, index) => (
            <View key={index} style={{ width: 33, height: 5, margin: 2, backgroundColor: index < selectedPlayers.length ? 'blue' : 'gray' }} />
          ))}
        </View>
        <TouchableOpacity>
          <Ionicons name="close" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <View style={{ borderBottomWidth: 2, marginBottom: 8 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text>Pick max 5 players from one team</Text>
        <Text>Credits Left: 100</Text>
      </View>
      <View style={{ borderBottomWidth: 2, marginBottom: 8 }} />

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 }}>
        {tabs.map((tab) => (
          <TouchableOpacity key={tab.key} onPress={() => setActiveTab(tab.key)}>
            <Text style={{ fontWeight: 'bold', color: activeTab === tab.key ? 'blue' : 'black' }}>{tab.key}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={{ textAlign: 'center', marginBottom: 8 }}>{tabs.find(tab => tab.key === activeTab)?.label}</Text>

       {/* Player List Header */}
       <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 18, backgroundColor: 'lightgray', marginBottom: 8 }}>
         <Text style={{ flex: 2 }}>SELECTED BY</Text>
         <Text style={{ flex: 1 }}>TEAM</Text>
         <Text style={{ flex: 1 }}>POINTS</Text>
         <Text style={{ flex: 1 }}>CREDITS</Text>
       </View>

      <FlatList
        data={players}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, borderBottomWidth: 1 }}>
            <Image source={item.image} style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }} />
            <View>
            <Text style={{ flex: 2 }}>{item.name}</Text>
            <Text style={{ marginBottom:10}}>{item.selectedBy}</Text>
            </View>
            <Text style={{ flex: 1, marginLeft:40 }}>{item.team}</Text>
            <Text style={{ flex: 1 }}>{item.points}</Text>
            <Text style={{ flex: 1 }}>{item.credits}</Text>
            <TouchableOpacity onPress={() => togglePlayerSelection(item.id)}>
              <Ionicons name={selectedPlayers.includes(item.id) ? "remove-circle" : "add-circle"} size={24} color={selectedPlayers.includes(item.id) ? "red" : "green"} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
    </ScrollView>
  );
};

export default CreateTeamScreen;












// import React, { useState, useEffect } from 'react';
// import { View, Text, TouchableOpacity, FlatList, Image } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';

// const players = [
//   { id: 1, name: 'Player 1', selectedBy: '95.46%', team: 'YG', points: 31.7, credits: 10.0, image: require('../../assets/chat/profile.jpg') },
//   { id: 2, name: 'Player 2', selectedBy: '21.6%', team: 'GT', points: 21.9, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
//   { id: 3, name: 'Player 3', selectedBy: '8.68%', team: 'YG', points: 18.7, credits: 9.5, image: require('../../assets/chat/profile.jpg') },
//   { id: 4, name: 'Player 4', selectedBy: '2.2%', team: 'YG', points: 6.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
//   { id: 5, name: 'Player 5', selectedBy: '46.62%', team: 'GT', points: 2.0, credits: 9.5, image: require('../../assets/chat/profile.jpg') },
//   { id: 6, name: 'Player 6', selectedBy: '26.98%', team: 'GT', points: 0.0, credits: 7.5, image: require('../../assets/chat/profile.jpg') },
//   { id: 7, name: 'Player 7', selectedBy: '2.39%', team: 'GT', points: 0.0, credits: 15.0, image: require('../../assets/chat/profile.jpg') },
//   { id: 8, name: 'Player 8', selectedBy: '1.1%', team: 'YG', points: 0.0, credits: 10.0, image: require('../../assets/chat/profile.jpg') },
//   { id: 9, name: 'Player 9', selectedBy: '0.86%', team: 'YG', points: 0.0, credits: 8.2, image: require('../../assets/chat/profile.jpg') },
//   { id: 10, name: 'Player 10', selectedBy: '4.5%', team: 'GT', points: 12.4, credits: 6.8, image: require('../../assets/chat/profile.jpg') }
// ];

// const tabs = [
//   { key: 'OF', label: 'Select at least 2 Out-Fielder' },
//   { key: 'IF', label: 'Select at least 2 In-Fielder' },
//   { key: 'P', label: 'Select at least 1 Pitcher' },
//   { key: 'C', label: 'Select at least 1 Catcher' }
// ];

// const CreateTeamScreen = () => {
//   const [selectedPlayers, setSelectedPlayers] = useState([]);
//   const [timer, setTimer] = useState(38 * 60 + 42); // 38m 42s
//   const [activeTab, setActiveTab] = useState('OF');

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTimer((prev) => (prev > 0 ? prev - 1 : 0));
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const formatTime = (time) => {
//     const minutes = Math.floor(time / 60);
//     const seconds = time % 60;
//     return `${minutes}m ${seconds}s`;
//   };

//   const togglePlayerSelection = (id) => {
//     setSelectedPlayers((prev) => {
//       if (prev.includes(id)) {
//         return prev.filter((playerId) => playerId !== id);
//       } else if (prev.length < 8) {
//         return [...prev, id];
//       }
//       return prev;
//     });
//   };

//   return (
//     <View style={{ padding: 16 }}>
//       {/* Header */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
//         <TouchableOpacity>
//           <Ionicons name="arrow-back" size={24} color="black" />
//         </TouchableOpacity>
//         <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 16 }}>Create Team</Text>
//       </View>

//       {/* Timer and Points */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
//         <Text style={{ fontSize: 16 }}>{formatTime(timer)}</Text>
//         <View style={{ width: 50, height: 50, borderRadius: 25, borderWidth: 2, justifyContent: 'center', alignItems: 'center' }}>
//           <Text>Points</Text>
//         </View>
//       </View>

//       {/* Profile Row */}
//       <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
//         <Image source={require('../../assets/chat/flagofjapan.jpg')} style={{ width: 40, height: 40, borderRadius: 20 }} />
//         <Text style={{ marginHorizontal: 10 }}>YG</Text>
//         <Text style={{ fontWeight: 'bold' }}>0 - 0</Text>
//         <Text style={{ marginHorizontal: 10 }}>HT</Text>
//         <Image source={require('../../assets/chat/flagofkorea.jpg')} style={{ width: 40, height: 40, borderRadius: 20 }} />
//       </View>

//       {/* Tabs */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 }}>
//         {tabs.map((tab) => (
//           <TouchableOpacity key={tab.key} onPress={() => setActiveTab(tab.key)}>
//             <Text style={{ fontWeight: 'bold', color: activeTab === tab.key ? 'blue' : 'black' }}>{tab.key}</Text>
//           </TouchableOpacity>
//         ))}
//       </View>

//       <Text style={{ textAlign: 'center', marginBottom: 8 }}>{tabs.find(tab => tab.key === activeTab)?.label}</Text>

//       {/* Player List */}
//       <FlatList
//         data={players}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, borderBottomWidth: 1 }}>
//             <Image source={item.image} style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }} />
//             <Text style={{ flex: 2 }}>{item.name}</Text>
//             <Text style={{ flex: 1 }}>{item.selectedBy}</Text>
//             <Text style={{ flex: 1 }}>{item.team}</Text>
//             <Text style={{ flex: 1 }}>{item.points}</Text>
//             <Text style={{ flex: 1 }}>{item.credits}</Text>
//             <TouchableOpacity onPress={() => togglePlayerSelection(item.id)}>
//               <Ionicons name={selectedPlayers.includes(item.id) ? "remove-circle" : "add-circle"} size={24} color={selectedPlayers.includes(item.id) ? "red" : "green"} />
//             </TouchableOpacity>
//           </View>
//         )}
//       />
//     </View>
//   );
// };

// export default CreateTeamScreen;
