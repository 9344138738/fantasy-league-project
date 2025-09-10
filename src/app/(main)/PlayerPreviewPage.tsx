import React from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function PlayerPreviewPage() {
  const { players } = useLocalSearchParams();

  let parsedPlayers = [];
  try {
    const raw = Array.isArray(players) ? players[0] : players;
    if (raw) {
      const decoded = decodeURIComponent(raw);
      parsedPlayers = JSON.parse(decoded);
    }
  } catch (e) {
    console.error("Error parsing players:", e);
    parsedPlayers = [];
  }

  // Group players by role
  const pitchers = parsedPlayers.filter((p) => p.tab === "P");
  const catchers = parsedPlayers.filter((p) => p.tab === "C");
  const infielders = parsedPlayers.filter((p) => p.tab === "IF");
  const outfielders = parsedPlayers.filter((p) => p.tab === "OF");

  return (
    <ImageBackground
      source={require("../../assets/images/baseballgroundfield.jpg")}
      style={styles.ground}
      resizeMode="cover"
    >
      {/* Outfielders */}
      <View style={styles.row}>
        {outfielders.map((p) => (
          <View key={p.id} style={styles.playerBox}>
            <View style={styles.circle}>
              <Text style={styles.icon}>OF</Text>
            </View>
            <Text style={styles.playerText}>{p.name}</Text>
            <Text style={styles.creditText}>{p.credits} Cr</Text>
          </View>
        ))}
      </View>

      {/* Infielders */}
      <View style={styles.row}>
        {infielders.map((p) => (
          <View key={p.id} style={styles.playerBox}>
            <View style={styles.circle}>
              <Text style={styles.icon}>IF</Text>
            </View>
            <Text style={styles.playerText}>{p.name}</Text>
            <Text style={styles.creditText}>{p.credits} Cr</Text>
          </View>
        ))}
      </View>

      {/* Pitchers */}
      <View style={styles.row}>
        {pitchers.map((p) => (
          <View key={p.id} style={styles.playerBox}>
            <View style={styles.circle}>
              <Text style={styles.icon}>P</Text>
            </View>
            <Text style={styles.playerText}>{p.name}</Text>
            <Text style={styles.creditText}>{p.credits} Cr</Text>
          </View>
        ))}
      </View>

      {/* Catchers */}
      <View style={styles.row}>
        {catchers.map((p) => (
          <View key={p.id} style={styles.playerBox}>
            <View style={styles.circle}>
              <Text style={styles.icon}>C</Text>
            </View>
            <Text style={styles.playerText}>{p.name}</Text>
            <Text style={styles.creditText}>{p.credits} Cr</Text>
          </View>
        ))}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  ground: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: "#006400",
    paddingVertical: 40,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginVertical: 10,
  },
  playerBox: {
    alignItems: "center",
    marginHorizontal: 10,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },
  icon: {
    fontWeight: "bold",
    color: "#333",
  },
  playerText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
    textAlign: "center",
    maxWidth: 80,
  },
  creditText: {
    color: "#233ff5ff", 
    fontWeight: "600",
    fontSize: 11,
    marginTop: 2,
  },
});
