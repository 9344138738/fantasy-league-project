import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const Terms = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", alignItems: "center", padding: 15, backgroundColor: "#007AFF", elevation: 5 }}>
  <TouchableOpacity onPress={() => router.back()} style={{ padding: 5 }}>
    <Ionicons name="arrow-back" size={24} color="#fff" />
  </TouchableOpacity>
  <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 15, color: "#fff" }}>Terms and Conditions</Text>
</View>

      <ScrollView style={styles.content}>
        <Text style={styles.text}>
          {"Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(50)}
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 22, fontWeight: "bold" },
  content: { flex: 1 },
  text: { fontSize: 16, color: "#333" },
});

export default Terms;
