// import React, { useState } from "react";
// import { View, Text, TouchableOpacity, Image, ScrollView, Animated } from "react-native";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";

// const RewardsPage = () => {
//   const [selectedTab, setSelectedTab] = useState("rewardshop");
//   const translateY = new Animated.Value(200); // Animation for the entire section

//   // Trigger animation on mount
//   React.useEffect(() => {
//     Animated.timing(translateY, {
//       toValue: 0,
//       duration: 500,
//       useNativeDriver: true,
//     }).start();
//   }, []);

//   const rewardSections = [
//     {
//       title: "Match Passes",
//       description: "Exclusive discounts on your favourite matches",
//       icon: "confirmation-number",
//       images: ["https://picsum.photos/200/300", "https://picsum.photos/205/300","https://picsum.photos/209/350","https://picsum.photos/220/370"],  
//     },
//     {
//       title: "Fantasy Shop",
//       description: "Grab your sports merchandise from the fantasy shop",
//       icon: "store",
//       images: ["https://picsum.photos/220/570", "https://picsum.photos/205/649","https://picsum.photos/270/340","https://picsum.photos/260/400"],
//     },
//     {
//       title: "Supa Atheleisure Collection",
//       description: "Shop sports-inspired new-age apparel",
//       icon: "checkroom",
//       images: ["https://picsum.photos/245/357", "https://picsum.photos/290/380","https://picsum.photos/253/328","https://picsum.photos/263/376"],
//     },
//     {
//       title: "Fancode Watch Live",
//       description: "Stream nail-biting action on exclusive matches",
//       icon: "live-tv",
//       images: ["https://picsum.photos/278/430", "https://via.placeholder.com/290/381", "https://picsum.photos/212/423","https://picsum.photos/424/379"],
//     },
//     {
//       title: "Lifestyle & Entertainment",
//       description: "Reserve the best experiences with your loved ones",
//       icon: "local-movies",
//       images: ["https://picsum.photos/280/330", "https://picsum.photos/285/450","https://picsum.photos/209/392","https://picsum.photos/261/384"],
//     },
//   ];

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
//         <TouchableOpacity>
//           <Ionicons name="menu" size={28} color="black" />
//         </TouchableOpacity>
//         <Text style={{ fontSize: 18, fontWeight: "bold" }}>Rewards</Text>
//         <View style={{ flexDirection: "row" }}>
//           <Ionicons name="information-circle-outline" size={24} color="red" style={{ marginRight: 10 }} />
//           <Ionicons name="gift-outline" size={24} color="red" />
//         </View>
//       </View>

//       {/* FantasyCoins Balance with fading line */}
//       <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
//         <View style={{ flex: 1, height: 1, backgroundColor: "#ccc", opacity: 0.2 }} />
//         <Text style={{ marginHorizontal: 10, color: "#555", fontSize: 14 }}>FantasyCoins Balance</Text>
//         <View style={{ flex: 1, height: 1, backgroundColor: "#ccc", opacity: 0.2 }} />
//       </View>

//       {/* Coin Balance */}
//       <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginVertical: 15 }}>
//         <Ionicons name="logo-yen" size={32} color="gold" />
//         <Text style={{ fontSize: 22, fontWeight: "bold", marginHorizontal: 5 }}>50</Text>
//         <TouchableOpacity>
//           <Ionicons name="chevron-forward-circle-outline" size={24} color="gray" />
//         </TouchableOpacity>
//       </View>

//       {/* Animated Section */}
//       <Animated.View
//         style={{
//           transform: [{ translateY }],
//           backgroundColor: "#F5F5F5",
//           padding: 15,
//           borderTopLeftRadius: 30,
//           borderTopRightRadius: 30,
//           flex: 1,
//         }}
//       >
//         {/* Toggle Buttons in a Single Large Rectangle */}
//         <View
//           style={{
//             flexDirection: "row",
//             backgroundColor: "#ddd",
//             borderRadius: 20,
//             padding: 5,
//             marginBottom: 10,
//           }}
//         >
//           {["rewardshop", "myrewards"].map((tab) => (
//             <TouchableOpacity
//               key={tab}
//               onPress={() => setSelectedTab(tab)}
//               style={{
//                 flex: 1,
//                 paddingVertical: 10,
//                 alignItems: "center",
//                 backgroundColor: selectedTab === tab ? "#007BFF" : "transparent",
//                 borderRadius: 15,
//               }}
//             >
//               <Text style={{ color: selectedTab === tab ? "white" : "#007BFF" }}>
//                 {tab === "rewardshop" ? "Reward Shop" : "My Rewards"}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* Reward Shop */}
//         {selectedTab === "rewardshop" && (
//           <ScrollView>
//             {rewardSections.map((section, index) => (
//               <View key={index} style={{ marginBottom: 20 }}>
//                 <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 5 }}>
//                   <MaterialIcons name={section.icon as any} size={24} color="black" />
//                   <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>{section.title}</Text>
//                 </View>
//                 <Text style={{ color: "#555", marginBottom: 10 }}>{section.description}</Text>

//                 {/* Horizontal Scrollable Images */}
//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                   {section.images.map((image, imgIndex) => (
//                     <Image
//                       key={imgIndex}
//                       source={{ uri: image }}
//                       style={{ width: 150, height: 100, borderRadius: 10, marginRight: 10 }}
//                     />
//                   ))}
//                 </ScrollView>

//                 {/* Separator */}
//                 <View style={{ height: 3, backgroundColor: "#E0E0E0", marginTop: 10 }} />
//               </View>
//             ))}
//           </ScrollView>
//         )}

//         {/* My Rewards */}
//         {selectedTab === "myrewards" && (
//           <ScrollView>
//             {/* Coupon Code Section */}
//             <TouchableOpacity
//               style={{
//                 flexDirection: "row",
//                 alignItems: "center",
//                 justifyContent: "space-between",
//                 padding: 15,
//                 backgroundColor: "#fff",
//                 borderRadius: 10,
//                 marginBottom: 10,
//               }}
//             >
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <MaterialIcons name="confirmation-number" size={24} color="black" />
//                 <Text style={{ marginLeft: 10, fontWeight: "bold" }}>Have a discount coupon code?</Text>
//               </View>
//               <Ionicons name="chevron-forward" size={20} color="black" />
//             </TouchableOpacity>

//             {/* Action Rewards */}
//             <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>Action Rewards</Text>

//             {/* Giveaways */}
//             <View>
//               <View style={{ flexDirection: "row", alignItems: "center" }}>
//                 <MaterialIcons name="card-giftcard" size={24} color="black" />
//                 <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>Giveaways</Text>
//               </View>
//               <Text style={{ color: "#555", marginBottom: 10 }}>
//                 Find all offers and discounts that make you feel special.
//               </Text>
//               <Image source={{ uri: "https://picsum.photos/900/322" }} style={{ width: 150, height: 170, borderRadius: 10, marginRight: 10 }} />
//               <TouchableOpacity>
//                 <Text style={{ color: "black", marginTop: 10 }}>Inactive Rewards ▼</Text>
//               </TouchableOpacity>
//             </View>
//           </ScrollView>
//         )}
//       </Animated.View>
//     </View>
//   );
// };

// export default RewardsPage;





import React, { useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView, Animated } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import MyHistory from "./myhistory"; 
import { router } from "expo-router";

const Rewards = () => {
  const [selectedTab, setSelectedTab] = useState("rewardshop");
  const [showHistory, setShowHistory] = useState(false); 
  const translateY = useRef(new Animated.Value(200)).current;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const rewardSections = [
    {
      title: "Match Passes",
      description: "Exclusive discounts on your favourite matches",
      icon: "confirmation-number",
      images: ["https://picsum.photos/200/300", "https://picsum.photos/205/300","https://picsum.photos/209/350","https://picsum.photos/220/370"],  
    },
    {
      title: "Fantasy Shop",
      description: "Grab your sports merchandise from the fantasy shop",
      icon: "store",
      images: ["https://picsum.photos/220/570", "https://picsum.photos/205/649","https://picsum.photos/270/340","https://picsum.photos/260/400"],
    },
    {
              title: "Supa Atheleisure Collection",
              description: "Shop sports-inspired new-age apparel",
              icon: "checkroom",
              images: ["https://picsum.photos/245/357", "https://picsum.photos/290/380","https://picsum.photos/253/328","https://picsum.photos/263/376"],
            },
            {
              title: "Fancode Watch Live",
              description: "Stream nail-biting action on exclusive matches",
              icon: "live-tv",
              images: ["https://picsum.photos/278/430", "https://via.placeholder.com/263/376", "https://picsum.photos/212/423","https://picsum.photos/424/379"],
            },
            {
              title: "Lifestyle & Entertainment",
              description: "Reserve the best experiences with your loved ones",
              icon: "local-movies",
              images: ["https://picsum.photos/280/330", "https://picsum.photos/285/450","https://picsum.photos/209/392","https://picsum.photos/261/384"],
            },
  ];
  
  if (showHistory) {
    return <MyHistory goBack={() => setShowHistory(false)} />;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={{
          backgroundColor: "#00FFFF", padding: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center" 
        }}>
        <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="menu" size={28} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Rewards</Text>
        <View style={{ flexDirection: "row" }}>
          <Ionicons name="information-circle-outline" size={26} color="red" style={{ marginRight: 10 }} />
          <Ionicons name="gift-outline" size={24} color="black" />
        </View>
      </View>

      {/* FantasyCoins Balance */}
      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 15 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: "#ccc", opacity: 0.2 }} />
        <Text style={{ marginHorizontal: 10, color: "#555", fontSize: 14 }}>FantasyCoins Balance</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: "#ccc", opacity: 0.2 }} />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginVertical: 15 }}>
        <Ionicons name="logo-yen" size={32} color="gold" />
        <Text style={{ fontSize: 22, fontWeight: "bold", marginHorizontal: 5 }}>50</Text>
        <TouchableOpacity onPress={() => setShowHistory(true)}>
          <Ionicons name="chevron-forward-circle-outline" size={24} color="gray" />
        </TouchableOpacity>
      </View>

      {/* Animated Section */}
      <Animated.View style={{
          transform: [{ translateY }],
          backgroundColor: "#F5F5F5",
          padding: 15,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          flex: 1,
        }}>
        {/* Toggle Buttons */}
        <View style={{
            flexDirection: "row",
            backgroundColor: "#ddd",
            borderRadius: 20,
            padding: 5,
            marginBottom: 10,
          }}>
          {["rewardshop", "myrewards"].map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setSelectedTab(tab)}
              style={{
                flex: 1,
                paddingVertical: 10,
                alignItems: "center",
                backgroundColor: selectedTab === tab ? "#007BFF" : "transparent",
                borderRadius: 15,
              }}>
              <Text style={{ color: selectedTab === tab ? "white" : "#007BFF" }}>
                {tab === "rewardshop" ? "Reward Shop" : "My Rewards"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Reward Shop */}
        {selectedTab === "rewardshop" && (
          <ScrollView>
            {rewardSections.map((section, index) => (
              <View key={index} style={{ marginBottom: 20 }}>
                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 5 }}>
                  <MaterialIcons name={section.icon as any} size={24} color="black" />
                  <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>{section.title}</Text>
                </View>
                <Text style={{ color: "#555", marginBottom: 10 }}>{section.description}</Text>

                {/* Horizontal Scrollable Images */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {section.images.map((image, imgIndex) => (
                    <Image
                      key={imgIndex}
                      source={{ uri: image }}
                      style={{ width: 150, height: 100, borderRadius: 10, marginRight: 10 }}
                    />
                  ))}
                </ScrollView>

                {/* Separator */}
                <View style={{ height: 3, backgroundColor: "#E0E0E0", marginTop: 10 }} />
              </View>
            ))}
          </ScrollView>
        )}

        {/* My Rewards */}
        {selectedTab === "myrewards" && (
          <ScrollView>
            <TouchableOpacity style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                padding: 15,
                backgroundColor: "#fff",
                borderRadius: 10,
                marginBottom: 10,
              }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <MaterialIcons name="confirmation-number" size={24} color="black" />
                <Text style={{ marginLeft: 10, fontWeight: "bold" }}>Have a discount coupon code?</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="black" />
            </TouchableOpacity>

            <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>Action Rewards</Text>

            <View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <MaterialIcons name="card-giftcard" size={24} color="black" />
                <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>Giveaways</Text>
              </View>
              <Text style={{ color: "#555", marginBottom: 10 }}>
                Find all offers and discounts that make you feel special.
              </Text>
              <Image source={{ uri: "https://picsum.photos/900/322" }} style={{ width: 150, height: 170, borderRadius: 10, marginRight: 10 }} />
              <TouchableOpacity>
                <Text style={{ color: "black", marginTop: 10 }}>Inactive Rewards ▼</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
};

export default Rewards;
