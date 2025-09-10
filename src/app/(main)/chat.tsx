// import React, { useState, useEffect } from "react";
// import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import Carousel from "react-native-reanimated-carousel";

// const ChatPage = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const images = [
//     require("../../assets/chat/chat2.jpg/320x50"),
//     require("../../assets/chat/chat2.jpg/320x50"),
//     require("../../assets/chat/chat2.jpg/320x50"),
//     require("../../assets/chat/chat2.jpg/320x50"),
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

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
//           <Ionicons name="arrow-back" size={24} color="black" />
//         </TouchableOpacity>
//         <Text style={{ fontSize: 18, fontWeight: "bold" }}>Chat</Text>
//         <TouchableOpacity>
//           <Ionicons name="information-circle-outline" size={24} color="black" />
//         </TouchableOpacity>
//       </View>

//       {/* Image Carousel */}
//       <Carousel
//         loop
//         width={300}
//         height={150}
//         autoPlay={true}
//         autoPlayInterval={5000}
//         data={images}
//         scrollAnimationDuration={1000}
//         renderItem={({ index }) => (
//           <Image source={images[index]} style={{ width: 300, height: 150, borderRadius: 10 }} />
//         )}
//       />

//       {/* Buttons */}
//       <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 15 }}>
//         <TouchableOpacity style={{ backgroundColor: "#007BFF", padding: 10, borderRadius: 5 }}>
//           <Ionicons name="chatbubbles-outline" size={20} color="white" />
//           <Text style={{ color: "white" }}>Direct Chat</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={{ backgroundColor: "#007BFF", padding: 10, borderRadius: 5 }}>
//           <Ionicons name="people-outline" size={20} color="white" />
//           <Text style={{ color: "white" }}>Create a Group</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Suggested People */}
//       <View style={{ flexDirection: "row", justifyContent: "space-between", marginHorizontal: 15 }}>
//         <Text style={{ fontSize: 16, fontWeight: "bold" }}>Suggested People</Text>
//         <TouchableOpacity>
//           <Text style={{ color: "blue" }}>View All</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Find Contacts */}
//       <TouchableOpacity
//         style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#DDF4FF", padding: 10, margin: 15, borderRadius: 5 }}
//       >
//         <View style={{ width: 10, height: 10, backgroundColor: "blue", marginRight: 10 }} />
//         <Text style={{ color: "blue" }}>Find your contacts who play fantasy league</Text>
//         <Ionicons name="chevron-forward-outline" size={18} color="blue" />
//       </TouchableOpacity>

//       {/* User List */}
//       <ScrollView>
//         {[600, 970, 850].map((score, index) => (
//           <View key={index} style={{ flexDirection: "row", alignItems: "center", padding: 15, borderBottomWidth: 1, borderColor: "#ccc" }}>
//             <Image
//               source={require("../../assets/chat/profile.jpg")}
//               style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }}
//             />
//             <View style={{ flex: 1 }}>
//               <Text style={{ fontSize: 16, fontWeight: "bold" }}>Test User {index + 1}</Text>
//               <Text style={{ color: "gray" }}>Skill Score: {score}</Text>
//             </View>
//             <TouchableOpacity style={{ backgroundColor: "#007BFF", padding: 8, borderRadius: 5 }}>
//               <Text style={{ color: "white" }}>Message</Text>
//             </TouchableOpacity>
//           </View>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// export default ChatPage;



import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Carousel from "react-native-reanimated-carousel";
import { router } from "expo-router";

const ChatPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    require("../../assets/chat/banner1.jpg"),
    require("../../assets/chat/banner2.jpg"),
    require("../../assets/chat/banner3.jpg"),
    require("../../assets/chat/banner4.jpg"),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: "#00FFFF", padding: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="menu" size={28} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Chat</Text>
        <TouchableOpacity>
          <Ionicons name="information-circle-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* Gap between header and carousel */}
      <View style={{ height: 10 }} />

      {/* Image Carousel */}
      <View style={{ alignItems: "center" }}>
        <Image source={images[currentIndex]} style={{ width: 360, height: 250, borderRadius: 10 }} />
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 5 }}>
          {images.map((_, index) => (
            <View
              key={index}
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: currentIndex === index ? "black" : "gray",
                marginHorizontal: 4,
              }}
            />
          ))}
        </View>
      </View>

      {/* Buttons */}
      <View style={{ flexDirection: "row", justifyContent: "space-around", marginVertical: 15 }}>
        <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#007BFF", padding: 10, borderRadius: 5, width: 140, justifyContent: "center" }}>
          <Ionicons name="chatbubbles-outline" size={20} color="white" style={{ marginRight: 5 }} />
          <Text style={{ color: "white" }}>Direct Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#007BFF", padding: 10, borderRadius: 5, width: 140, justifyContent: "center" }}>
          <Ionicons name="people-outline" size={20} color="white" style={{ marginRight: 5 }} />
          <Text style={{ color: "white" }}>Create a Group</Text>
        </TouchableOpacity>
      </View>

      {/* Suggested People */}
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginHorizontal: 15 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Suggested People</Text>
        <TouchableOpacity>
          <Text style={{ color: "black" }}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Find Contacts */}
      <TouchableOpacity
        style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#DDF4FF", padding: 10, margin: 15, borderRadius: 5 }}
      >
        <View style={{ width: 10, height: 10, backgroundColor: "blue", marginRight: 10 }} />
        <Text style={{ color: "blue" }}>Find your contacts who play fantasy league</Text>
        <Ionicons name="chevron-forward-outline" size={18} color="blue" />
      </TouchableOpacity>

      {/* User List */}
      <ScrollView>
        {[600, 970, 850].map((score, index) => (
          <View key={index} style={{ flexDirection: "row", alignItems: "center", padding: 15, borderBottomWidth: 1, borderColor: "#ccc", borderStyle: "dotted" }}>
            <Image
              source={require("../../assets/chat/profile.jpg")}
              style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }}
            />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>Test User {index + 1}</Text>
              <Text style={{ color: "gray" }}>Skill Score: {score}</Text>
            </View>
            <TouchableOpacity style={{ backgroundColor: "#007BFF", padding: 8, borderRadius: 5 }}>
              <Text style={{ color: "white" }}>Message</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default ChatPage;
