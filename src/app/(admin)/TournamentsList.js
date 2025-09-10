import React, { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";

const TournamentsList = () => {
  const navigation = useNavigation();
  const [tournaments, setTournaments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/get-tournaments/")
      .then((response) => {
        setTournaments(response.data.tournaments);
      })
      .catch((error) => {
        console.error("Error fetching tournaments:", error);
      });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Upcoming Tournaments</Text>
      {tournaments.map((tournament) => {
        // Ensure team1 and team2 exist before accessing properties
        const team1 = tournament.team1 || { name: "Unknown Team", logo: null };
        const team2 = tournament.team2 || { name: "Unknown Team", logo: null };

        return (
          <View key={tournament.tournament_ID} style={styles.card}>
            <Text style={styles.title}>{tournament.tournament_name}</Text>
            <Text>League: {tournament.tournament_league}</Text>
            <Text>Venue: {tournament.venue}</Text>
            <Text>Start Date: {new Date(tournament.start_date).toLocaleString()}</Text>
            <Text>Prize Pool: ¥{tournament.prize_pool}</Text>
            <Text>Total Spots: {tournament.total_spots}</Text>

            <View style={styles.teams}>
              <View style={styles.team}>
                {team1.logo ? (
                  <Image source={{ uri: `data:image/png;base64,${team1.logo}` }} style={styles.logo} />
                ) : (
                  <Text>No Image</Text>
                )}
                <Text>{team1.name}</Text>
              </View>
              <Text style={styles.vsText}>VS</Text>
              <View style={styles.team}>
                {team2.logo ? (
                  <Image source={{ uri: `data:image/png;base64,${team2.logo}` }} style={styles.logo} />
                ) : (
                  <Text>No Image</Text>
                )}
                <Text>{team2.name}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("ContestsList", { tournamentId: tournament.tournament_ID })}
            >
              <Text style={styles.buttonText}>Enter Tournament</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  card: { backgroundColor: "#fff", padding: 15, borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "bold" },
  teams: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
  team: { alignItems: "center" },
  logo: { width: 80, height: 80, borderRadius: 10 },
  vsText: { fontSize: 20, fontWeight: "bold" },
  button: { backgroundColor: "#007bff", padding: 10, borderRadius: 5, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" }
});

export default TournamentsList;
