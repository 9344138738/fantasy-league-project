import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import axios from "axios";
import { useRoute } from "@react-navigation/native";

const ContestsList = () => {
  const route = useRoute();
  const tournamentId = route?.params?.tournamentId;

  const [contests, setContests] = useState([]);

  useEffect(() => {
    if (!tournamentId) return;

    axios
      .get(`http://localhost:8000/get-contests/${tournamentId}`)
      .then((res) => {
        setContests(res.data.contests);
      })
      .catch((err) => {
        console.error("Error fetching contests:", err);
      });
  }, [tournamentId]);

  const renderContest = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.contest_name}</Text>
      <Text>Type: {item.contest_type}</Text>
      <Text>Prize Pool: ¥{item.prize_pool}</Text>
      <Text>Entry Price: ¥{item.entry_price}</Text>
      <Text>Total Spots: {item.total_spots}</Text>
      <Text>Entries: {item.entries}</Text>
    </View>
  );

  if (!tournamentId) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Invalid Access</Text>
        <Text style={{ textAlign: "center" }}>No tournament selected.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Available Contests</Text>
      <FlatList
        data={contests}
        keyExtractor={(item) => item._id}
        renderItem={renderContest}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 5 },
});

export default ContestsList;
