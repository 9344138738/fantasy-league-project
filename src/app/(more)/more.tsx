// import React from "react";
// import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";

// const MorePage = () => {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>More</Text>
//       <View style={styles.box}>
//         {/* Navigation Options */}
//         {[
//           { label: "Community Guidelines", route: "/(more)/community", icon: "information-circle-outline" },
//           { label: "About Us", route: "/(more)/about", icon: "people-outline" },
//           { label: "Legality", route: "/(more)/legality", icon: "shield-checkmark-outline" },
//           { label: "Terms and Conditions", route: "/(more)/terms", icon: "document-text-outline" },
//         ].map((item, index) => (
//           <TouchableOpacity key={index} style={styles.option} onPress={() => router.push(item.route)}>
//             <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={24} color="#555" />
//             <Text style={styles.label}>{item.label}</Text>
//             <Ionicons name="chevron-forward" size={24} color="#555" style={styles.chevron} />
//           </TouchableOpacity>
//         ))}
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#fff", padding: 20 },
//   title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
//   box: { backgroundColor: "#f9f9f9", borderRadius: 10, padding: 10, elevation: 2 },
//   option: { flexDirection: "row", alignItems: "center", padding: 15, borderBottomWidth: 1, borderBottomColor: "#ddd" },
//   label: { flex: 1, fontSize: 16, color: "#333", marginLeft: 10 },
//   chevron: { marginLeft: "auto" },
// });

// export default MorePage;




import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const moreOptions = [
  { name: "information-circle-outline", label: "Community Guidelines", route: "/(more)/community" },
  { name: "people-outline", label: "About Us", route: "/(more)/about" },
  { name: "shield-checkmark-outline", label: "Legality", route: "/(more)/legality" },
  { name: "document-text-outline", label: "Terms and Conditions", route: "/(more)/terms" },
];

const MorePage = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Custom Header with Background Color */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/Home")} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>More</Text>
      </View>

      {/* Box Container for Options */}
      <View style={styles.boxContainer}>
        {moreOptions.map((option, index) => (
          <TouchableOpacity key={index} style={styles.optionBox} onPress={() => router.push(option.route)}>
            <Ionicons name={option.name as any} size={28} color="#333" />
            <Text style={styles.optionLabel}>{option.label}</Text>
            <Ionicons name="chevron-forward" size={24} color="#888" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f4", padding: 20 },

  /** Header Styles */
  header: { flexDirection: "row", alignItems: "center", padding: 15, backgroundColor: "#007AFF", elevation: 5 },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: "bold", marginLeft: 15, color: "#fff" },

  /** Box Container for More Options */
  boxContainer: { backgroundColor: "#fff", borderRadius: 15, padding: 10, elevation: 3, marginTop: 20 },

  /** Individual Option Styles */
  optionBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    marginVertical: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  optionLabel: { flex: 1, fontSize: 16, fontWeight: "500", color: "#333", marginLeft: 10 },
});

export default MorePage;
