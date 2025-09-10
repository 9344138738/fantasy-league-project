// import React from "react";
// import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
// import { DrawerContentScrollView } from "@react-navigation/drawer";
// import { Ionicons, MaterialIcons } from "@expo/vector-icons";

// const CustomDrawer = (props) => {
//   const { navigation } = props; // Use navigation prop to navigate between screens

//   return (
//     <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
//       {/* User Profile Section */}
//       <View style={styles.profileSection}>
//         <Image
//           source={{ uri: "https://via.placeholder.com/50" }} // Replace with actual user image
//           style={styles.profileImage}
//         />
//         <Text style={styles.username}>Username</Text>
//         <Text style={styles.skillScore}>
//           Skill Score: <Ionicons name="lock-closed" size={14} color="#fff" />
//         </Text>
//       </View>

//       {/* Menu Items */}
//       <View style={styles.menuSection}>
//         <TouchableOpacity style={styles.menuItem}>
//           <MaterialIcons name="account-balance-wallet" size={22} color="#000" />
//           <Text style={styles.menuText}>My Balance</Text>
//           <Text style={styles.balanceAmount}>₹0</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.addCashButton}>
//           <Text style={styles.addCashText}>ADD CASH</Text>
//         </TouchableOpacity>

//         {/* List Menu Items */}
//         <MenuItem icon="chatbubble-outline" title="Chat" />
//         <MenuItem icon="person-add-outline" title="Refer & Earn" />
//         <MenuItem icon="medal-outline" title="Winners" />
//         <MenuItem icon="settings-outline" title="My Info & Settings" />
//         <MenuItem icon="game-controller-outline" title="How to Play" />
        
//         {/* "More" menu item, navigate to More screen */}
//         <TouchableOpacity 
//   style={styles.menuItem}
//   onPress={() => navigation.navigate('(referandearn)/invitefriends')} 
// >
//   <Ionicons name="person-add-outline" size={22} color="#000" />
//   <Text style={styles.menuText}>Refer & Earn</Text>
// </TouchableOpacity>
//         <TouchableOpacity 
//   style={styles.menuItem}
//   onPress={() => navigation.navigate('(responsibleplay)/responsibleplay')} 
// >
//   <Ionicons name="hand-left-outline" size={22} color="#000" />
//   <Text style={styles.menuText}>Responsible Play</Text>
// </TouchableOpacity>

//         <TouchableOpacity 
//   style={styles.menuItem}
//   onPress={() => navigation.navigate('(more)/more')} 
// >
//   <Ionicons name="ellipsis-horizontal-outline" size={22} color="#000" />
//   <Text style={styles.menuText}>More</Text>
// </TouchableOpacity>

//       </View>

//       {/* Help Section */}
//       <TouchableOpacity style={styles.helpSection}>
//         <Ionicons name="headset-outline" size={22} color="#000" />
//         <Text style={styles.menuText}>24x7 Help & Support</Text>
//       </TouchableOpacity>

//       {/* Version Info */}
//       <Text style={styles.versionText}>VERSION 0.0.1</Text>
//     </DrawerContentScrollView>
//   );
// };

// // **Reusable Menu Item Component**
// const MenuItem = ({ icon, title }) => (
//   <TouchableOpacity style={styles.menuItem}>
//     <Ionicons name={icon} size={22} color="#000" />
//     <Text style={styles.menuText}>{title}</Text>
//   </TouchableOpacity>
// );

// export default CustomDrawer

// const styles = StyleSheet.create({
//   profileSection: {
//     backgroundColor: "#000",
//     padding: 20,
//     alignItems: "center",
//   },
//   profileImage: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     marginBottom: 8,
//   },
//   username: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   skillScore: {
//     color: "#fff",
//     fontSize: 14,
//   },
//   menuSection: {
//     paddingHorizontal: 16,
//     marginTop: 10,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//   },
//   menuText: {
//     fontSize: 16,
//     marginLeft: 10,
//     flex: 1,
//   },
//   balanceAmount: {
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   addCashButton: {
//     backgroundColor: "#DFF2E1",
//     paddingVertical: 10,
//     alignItems: "center",
//     borderRadius: 5,
//     marginVertical: 10,
//   },
//   addCashText: {
//     color: "#008000",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   helpSection: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     marginTop: 10,
//   },
//   versionText: {
//     fontSize: 12,
//     textAlign: "center",
//     marginVertical: 10,
//     color: "#888",
//   },
// });





// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity, Image, Animated, StyleSheet } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { NavigationProp, useNavigation } from '@react-navigation/native';
// import { Easing } from 'react-native-reanimated';

// type DrawerParamList = {
//   ReferEarn: undefined;
//   Winners: undefined;
//   MyInfo: undefined;
//   HowToPlay: undefined;
//   ResponsiblePlay: undefined;
//   More: undefined;
//   HelpSupport: undefined;
// };

// const CustomDrawer = () => {
//   const navigation = useNavigation<NavigationProp<DrawerParamList>>();

//   const [rotation, setRotation] = useState(new Animated.Value(0));
//   const [isDarkIcon, setIsDarkIcon] = useState(false);

//   const handleToggleIcon = () => {
//     Animated.timing(rotation, {
//       toValue: isDarkIcon ? 0 : 1,
//       duration: 500,
//       easing: Easing.inOut(Easing.ease),
//       useNativeDriver: true,
//     }).start(() => {
//       setIsDarkIcon(!isDarkIcon);
//     });
//   };

//   const rotateIcon = rotation.interpolate({
//     inputRange: [0, 1],
//     outputRange: ['0deg', '360deg'],
//   });

//   return (
//     <View style={styles.container}>
//       {/* My Balance & Add Cash */}
//       <View style={styles.balanceSection}>
//         <Text style={styles.balanceText}>My Balance</Text>
//         <Text style={styles.amountText}>¥12,500</Text>
//         <TouchableOpacity style={styles.addCashButton}>
//           <Text style={styles.addCashText}>+ Add Cash</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Profile Section */}
//       <View style={styles.profileSection}>
//         <Image source={{ uri: 'https://your-profile-image-url.com' }} style={styles.profileImage} />
        
//         {/* Animated Sun & Moon Toggle */}
//         <TouchableOpacity style={styles.themeSwitchButton} onPress={handleToggleIcon}>
//           <Animated.View style={{ transform: [{ rotate: rotateIcon }] }}>
//             <Ionicons name={isDarkIcon ? "sunny" : "moon"} size={30} color={isDarkIcon ? "#ffd700" : "#000"} />
//           </Animated.View>
//         </TouchableOpacity>

//         <Text style={styles.profileName}>ONIICHA STARS</Text>
//         <Text style={styles.skillScore}>Skill Score: 🔒</Text>
//       </View>

//       {/* Menu Box */}
//       <View style={styles.menuBox}>
//         {menuItems.map((item, index) => (
//           <View key={index}>
//             <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(item.route as keyof DrawerParamList)}>
//               <Ionicons name={item.icon} size={26} color="#000" />
//               <Text style={styles.menuText}>{item.title}</Text>
//             </TouchableOpacity>
//             {/* Divider Line */}
//             {index !== menuItems.length - 1 && <View style={styles.divider} />}
//           </View>
//         ))}
//       </View>

//       {/* Small Box for Help & Support */}
//       <View style={styles.helpBox}>
//         <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("HelpSupport" as keyof DrawerParamList)}>
//           <Ionicons name="headset-outline" size={26} color="#000" />
//           <Text style={styles.menuText}>24x7 Help & Support</Text>
//         </TouchableOpacity>
//       </View>

//       {/* Version Text */}
//       <Text style={styles.versionText}>VERSION 5.37.0</Text>
//     </View>
//   );
// };

// // Navigation Menu Items
// const menuItems = [
//   { icon: "gift-outline", title: "Refer & Earn", route: "ReferEarn" },
//   { icon: "trophy-outline", title: "Winners", route: "Winners" },
//   { icon: "settings-outline", title: "My Info & Settings", route: "MyInfo" },
//   { icon: "game-controller-outline", title: "How to Play", route: "HowToPlay" },
//   { icon: "shield-checkmark-outline", title: "Responsible Play", route: "ResponsiblePlay" },
//   { icon: "ellipsis-horizontal-outline", title: "More", route: "More" },
// ];

// export default CustomDrawer;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 30,
//     backgroundColor: "#f8f8f8",
//     borderTopRightRadius: 30,
//     borderBottomRightRadius: 30,
//   },
//   balanceSection: {
//     backgroundColor: "#fff",
//     padding: 15,
//     borderRadius: 15,
//     alignItems: "center",
//     marginBottom: 15,
//     elevation: 3,
//   },
//   balanceText: {
//     fontSize: 18,
//     fontWeight: "600",
//     color: "#444",
//   },
//   amountText: {
//     fontSize: 22,
//     fontWeight: "700",
//     color: "#000",
//     marginVertical: 5,
//   },
//   addCashButton: {
//     backgroundColor: "#ff4500",
//     paddingVertical: 8,
//     paddingHorizontal: 20,
//     borderRadius: 20,
//   },
//   addCashText: {
//     fontSize: 16,
//     color: "#fff",
//     fontWeight: "600",
//   },
//   profileSection: {
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   profileImage: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     marginBottom: 10,
//   },
//   themeSwitchButton: {
//     position: "absolute",
//     top: 5,
//     right: 5,
//     padding: 10,
//   },
//   profileName: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#000",
//   },
//   skillScore: {
//     fontSize: 16,
//     color: "#666",
//     fontWeight: "500",
//   },
//   menuBox: {
//     backgroundColor: "#fff",
//     borderRadius: 15,
//     paddingVertical: 10,
//     paddingHorizontal: 10,
//     elevation: 3,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//   },
//   menuText: {
//     fontSize: 18,
//     fontWeight: "600",
//     marginLeft: 10,
//   },
//   divider: {
//     height: 1,
//     backgroundColor: "#ddd",
//     marginVertical: 5,
//     marginHorizontal: 15,
//   },
//   helpBox: {
//     backgroundColor: "#fff",
//     borderRadius: 15,
//     paddingVertical: 12,
//     paddingHorizontal: 15,
//     marginTop: 15,
//     elevation: 3,
//   },
//   versionText: {
//     fontSize: 14,
//     color: "#888",
//     textAlign: "center",
//     marginTop: 15,
//   },
// });


import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Animated, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { Easing } from 'react-native-reanimated';
import { router } from 'expo-router';

type DrawerParamList = {
  ReferEarn: undefined;
  Winners: undefined;
  MyInfo: undefined;
  HowToPlay: undefined;
  ResponsiblePlay: undefined;
  More: undefined;
  HelpSupport: undefined;
};

const CustomDrawer = () => {
  const navigation = useNavigation<NavigationProp<DrawerParamList>>();

  const [rotation, setRotation] = useState(new Animated.Value(0));
  const [isDarkIcon, setIsDarkIcon] = useState(false);

  const handleToggleIcon = () => {
    Animated.timing(rotation, {
      toValue: isDarkIcon ? 0 : 1,
      duration: 400,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setIsDarkIcon(!isDarkIcon);
    });
  };

  const rotateIcon = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* Profile Section at the Top */}
      <View style={styles.profileSection}>
        {/* Animated Sun & Moon Toggle (Moved to Top) */}
        <TouchableOpacity style={styles.themeSwitchButton} onPress={handleToggleIcon}>
          <Animated.View style={{ transform: [{ rotate: rotateIcon }] }}>
            <Ionicons name={isDarkIcon ? "sunny" : "moon"} size={26} color={isDarkIcon ? "#000" : "#000"} />
          </Animated.View>
        </TouchableOpacity>

        {/* Profile Image */}
        <Image source={{ uri: 'https://imgur.com/TFYd5tc.jpg' }} style={styles.profileImage} />
        <Text style={styles.profileName}>Test_User</Text>
      </View>

      {/* My Balance Section */}
      <View style={styles.balanceSection}>
        <Text style={styles.balanceText}>My Balance</Text>
        <Text style={styles.amountText}>¥12,500</Text>
        <TouchableOpacity style={styles.addCashButton}>
          <Text style={styles.addCashText}>Add Cash</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Box */}
      <View style={styles.menuBox}>
        {menuItems.map((item, index) => (
          <View key={index}>
            <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(item.route as keyof DrawerParamList)}>
              <Ionicons name={item.icon} size={22} color="#000" />
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
            {/* Divider Line */}
            {index !== menuItems.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </View>

      {/* Small Box for Help & Support */}
      {/* <View style={styles.helpBox}>
        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("help-support" as keyof DrawerParamList)}>
          <Ionicons name="headset-outline" size={22} color="#000" />
          <Text style={styles.menuText}>24x7 Help & Support</Text>
        </TouchableOpacity>
      </View> */}

      <View style={styles.helpBox}>
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push("/help-support")}>
          <Ionicons name="headset-outline" size={22} color="#000" />
          <Text style={styles.menuText}>24x7 Help & Support</Text>
        </TouchableOpacity>
      </View>

        {/* <View style={styles.helpBox}>
        <TouchableOpacity onPress={() => router.push("/help-support")}> */}
          {/* <Ionicons name="menu" size={28} color="black" /> */}
          {/* <Ionicons name="headset-outline" size={22} color="#000" />
          <Text style={styles.menuText}>24x7 Help & Support</Text>
        </TouchableOpacity>
        </View> */}

      {/* Version Text */}
      <Text style={styles.versionText}>VERSION 0.0.1</Text>
    </View>
  );
};

// Navigation Menu Items
const menuItems = [
  { icon: "gift-outline", title: "Refer & Earn", route: "(referandearn)/invitefriends" },
  { icon: "medal-outline", title: "Winners", route: "(winners)/winners" },
  { icon: "settings-outline", title: "My Info & Settings", route: "(settings)/settings" },
  { icon: "game-controller-outline", title: "How to Play", route: "(howtoplay)/howtoplay" },
  { icon: "shield-checkmark-outline", title: "Responsible Play", route: "(responsibleplay)/responsibleplay" },
  { icon: "ellipsis-horizontal-outline", title: "More", route: "(more)/more" },
];

export default CustomDrawer;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 25,
    backgroundColor: "#f8f8f8",
    borderTopRightRadius: 35,
    borderBottomRightRadius: 35,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 10,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 85,
    marginBottom: 5,
    backgroundColor: "#454545",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },
  themeSwitchButton: {
    position: "absolute",
    top: -5,
    right: -5,
    padding: 10,
  },
  balanceSection: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 12,
    elevation: 3,
  },
  balanceText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
  },
  amountText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
    marginVertical: 4,
  },
  addCashButton: {
    backgroundColor: "#ff4500",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 18,
  },
  addCashText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
  menuBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 8,
    paddingHorizontal: 8,
    elevation: 3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  menuText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  divider: {
    height: 0.8,
    backgroundColor: "#ddd",
    marginVertical: 4,
    marginHorizontal: 12,
  },
  helpBox: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 12,
    elevation: 3,
  },
  versionText: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
    marginTop: 12,
  },
});
