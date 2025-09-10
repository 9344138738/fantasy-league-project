// import React from "react";
// import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
// import { Ionicons } from "@expo/vector-icons";

// const MyHistory = ({ navigation }) => {
//   return (
//     <View style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Header */}
//       <View
//         style={{
//           flexDirection: "row",
//           justifyContent: "space-between",
//           alignItems: "center",
//           backgroundColor: "#00FFFF",
//           padding: 15,
//         }}
//       >
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Ionicons name="arrow-back" size={28} color="black" />
//         </TouchableOpacity>
//         <Text style={{ fontSize: 18, fontWeight: "bold" }}>My History</Text>
//         <View style={{ flexDirection: "row", alignItems: "center" }}>
//           <Ionicons name="logo-yen" size={24} color="gold" />
//           <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>50</Text>
//         </View>
//       </View>

//       <ScrollView style={{ padding: 15 }}>
//         {/* Date Box */}
//         <View
//           style={{
//             backgroundColor: "#E0E0E0",
//             padding: 10,
//             borderRadius: 5,
//             flexDirection: "row",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: 15,
//           }}
//         >
//           <Text style={{ fontSize: 14, fontWeight: "bold", color: "#555" }}>25 Jan 2025</Text>
//           <Ionicons name="close" size={18} color="#555" />
//         </View>

//         {/* History Items */}
//         {[
//           { title: "Hanshin Tigers vs Yomiuri Giants", expiry: "24 Jul 2025", coins: 10 },
//           { title: "ORIX Buffaloes vs Fukuoka SoftBank Hawks", expiry: "24 Jul 2025", coins: 10 },
//           { title: "First Team Created", expiry: "24 Jul 2025", coins: 30, bonus: true },
//         ].map((item, index) => (
//           <View key={index}>
//             <View
//               style={{
//                 flexDirection: "row",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 paddingVertical: 12,
//               }}
//             >
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <View
//                   style={{
//                     width: 40,
//                     height: 40,
//                     borderRadius: 20,
//                     backgroundColor: "#E0E0E0",
//                     justifyContent: "center",
//                     alignItems: "center",
//                     marginRight: 10,
//                   }}
//                 >
//                   <Ionicons name="trophy" size={22} color="black" />
//                 </View>
//                 <View>
//                   <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.title}</Text>
//                   <Text style={{ fontSize: 12, color: "#555" }}>Expiring on {item.expiry}</Text>
//                 </View>
//               </View>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <Text style={{ fontSize: 16, fontWeight: "bold", color: "black" }}>+{item.coins}</Text>
//                 <Ionicons name="logo-yen" size={18} color="gold" style={{ marginLeft: 3 }} />
//               </View>
//             </View>

//             {/* BONUS Tag */}
//             {item.bonus && (
//               <View
//                 style={{
//                   alignSelf: "flex-start",
//                   backgroundColor: "#007BFF",
//                   paddingHorizontal: 10,
//                   paddingVertical: 3,
//                   borderRadius: 4,
//                   marginTop: 5,
//                 }}
//               >
//                 <Text style={{ color: "white", fontSize: 12 }}>BONUS</Text>
//               </View>
//             )}

//             {/* Separator Line */}
//             {index < 2 && <View style={{ height: 1, backgroundColor: "#E0E0E0", marginVertical: 12 }} />}
//           </View>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// export default MyHistory;




import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MyHistory = ({ goBack }) => {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#00FFFF", padding: 15 }}>
        <TouchableOpacity onPress={goBack}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>My History</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="logo-yen" size={24} color="gold" />
          <Text style={{ fontSize: 16, fontWeight: "bold", marginLeft: 5 }}>50</Text>
        </View>
      </View>

      <ScrollView style={{ padding: 15 }}>
        {/* Date Box */}
        <View style={{ backgroundColor: "#E0E0E0", padding: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
          <Text style={{ fontSize: 14, fontWeight: "bold", color: "#555" }}>25 Jan 2025</Text>
          {/* <Ionicons name="close" size={18} color="#555" /> */}
        </View>

        {/* History Items */}
        {[
          { title: "Hanshin Tigers vs Yomiuri Giants", expiry: "24 Jul 2025", coins: 10 },
          { title: "ORIX Buffaloes vs Fukuoka SoftBank", expiry: "24 Jul 2025", coins: 10 },
          { title: "First Team Created", expiry: "24 Jul 2025", coins: 30, bonus: true },
        ].map((item, index) => (
          <View key={index}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: "#E0E0E0", justifyContent: "center", alignItems: "center", marginRight: 10 }}>
                  <Ionicons name="trophy" size={22} color="black" />
                </View>
                <View>
                  <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.title}</Text>
                  <Text style={{ fontSize: 12, color: "#555" }}>Expiring on {item.expiry}</Text>
                </View>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text style={{ fontSize: 16, fontWeight: "bold", color: "black" }}>+{item.coins}</Text>
                <Ionicons name="logo-yen" size={18} color="gold" style={{ marginLeft: 3 }} />
              </View>
            </View>

            {/* BONUS Tag */}
            {item.bonus && (
              <View style={{ alignSelf: "flex-start", backgroundColor: "#007BFF", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 40, marginTop: -20, marginLeft: 305 }}>
                <Text style={{ color: "white", fontSize: 12 }}>BONUS</Text>
              </View>
            )}

            {/* Separator Line */}
            {index < 2 && <View style={{ height: 1, backgroundColor: "#E0E0E0", marginVertical: 12 }} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default MyHistory;
