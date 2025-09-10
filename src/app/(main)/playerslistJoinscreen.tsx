import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";

const TABS = ["P", "C", "IF", "OF"];

// Baseball rules (hard limits)
const TEAM_LIMITS = { P: 2, C: 1, IF: 4, OF: 3 };
const ROLE_NAMES = {
  P: "Pitchers",
  C: "Catcher",
  IF: "In Fielders",
  OF: "Out Fielders",
};

// Exact popup messages you requested
const ALERT_TEXT = {
  P: "hey , 2 Pitchers you already selected in your team",
  C: "hey , 1 Catcher you already selected in your team",
  IF: "hey , 4 In Fielders you already selected in your team",
  OF: "hey , 3  out Fielders you already selected in your team",
};

// Max credits
const MAX_CREDITS = 85;

const DUMMY_PLAYERS = {
  P: [
    { id: "p1",  name: "Shohei Ohtani",     team: "Angels",   credits: 10.0, tab: "P" },
    { id: "p2",  name: "Jacob deGrom",      team: "Rangers",  credits: 9.5, tab: "P" },
    { id: "p3",  name: "Max Scherzer",      team: "Mets",     credits: 9.2, tab: "P" },
    { id: "p4",  name: "Clayton Kershaw",   team: "Dodgers",  credits: 9.0, tab: "P" },
    { id: "p5",  name: "Gerrit Cole",       team: "Yankees",  credits: 8.8, tab: "P" },
    { id: "p6",  name: "Zack Wheeler",      team: "Phillies", credits: 8.5, tab: "P" },
    { id: "p7",  name: "Shane Bieber",      team: "Guardians",credits: 8.3, tab: "P" },
    { id: "p8",  name: "Justin Verlander",  team: "Astros",   credits: 8.1, tab: "P" },
    { id: "p9",  name: "Blake Snell",       team: "Padres",   credits: 7.9, tab: "P" },
    { id: "p10", name: "Logan Webb",        team: "Giants",   credits: 7.5, tab: "P" },
  ],
  C: [
    { id: "c1",  name: "Will Smith",        team: "Dodgers",  credits: 9.0, tab: "C" },
    { id: "c2",  name: "J.T. Realmuto",     team: "Phillies", credits: 8.7, tab: "C" },
    { id: "c3",  name: "Salvador Perez",    team: "Royals",   credits: 8.5, tab: "C" },
    { id: "c4",  name: "Sean Murphy",       team: "Braves",   credits: 8.3, tab: "C" },
    { id: "c5",  name: "Yasmani Grandal",   team: "White Sox",credits: 8.0, tab: "C" },
    { id: "c6",  name: "Tyler Stephenson",  team: "Reds",     credits: 7.8, tab: "C" },
    { id: "c7",  name: "Keibert Ruiz",      team: "Nationals",credits: 7.6, tab: "C" },
    { id: "c8",  name: "Christian Vázquez", team: "Twins",    credits: 7.5, tab: "C" },
    { id: "c9",  name: "Gary Sánchez",      team: "Padres",   credits: 7.3, tab: "C" },
    { id: "c10", name: "Elias Díaz",        team: "Rockies",  credits: 7.0, tab: "C" },
  ],
  IF: [
    { id: "if1",  name: "Freddie Freeman",   team: "Dodgers",  credits: 9.3, tab: "IF" },
    { id: "if2",  name: "José Altuve",       team: "Astros",   credits: 9.0, tab: "IF" },
    { id: "if3",  name: "Manny Machado",     team: "Padres",   credits: 8.8, tab: "IF" },
    { id: "if4",  name: "Nolan Arenado",     team: "Cardinals",credits: 8.6, tab: "IF" },
    { id: "if5",  name: "Francisco Lindor",  team: "Mets",     credits: 8.4, tab: "IF" },
    { id: "if6",  name: "Xander Bogaerts",   team: "Padres",   credits: 8.2, tab: "IF" },
    { id: "if7",  name: "Bo Bichette",       team: "Blue Jays",credits: 8.0, tab: "IF" },
    { id: "if8",  name: "Dansby Swanson",    team: "Cubs",     credits: 7.8, tab: "IF" },
    { id: "if9",  name: "Matt Olson",        team: "Braves",   credits: 7.6, tab: "IF" },
    { id: "if10", name: "Anthony Rizzo",     team: "Yankees",  credits: 7.4, tab: "IF" },
  ],
  OF: [
    { id: "of1",  name: "Aaron Judge",       team: "Yankees",  credits: 10.0, tab: "OF" },
    { id: "of2",  name: "Mookie Betts",      team: "Dodgers",  credits: 9.6, tab: "OF" },
    { id: "of3",  name: "Ronald Acuña Jr.",  team: "Braves",   credits: 9.4, tab: "OF" },
    { id: "of4",  name: "Bryce Harper",      team: "Phillies", credits: 9.2, tab: "OF" },
    { id: "of5",  name: "Juan Soto",         team: "Padres",   credits: 9.0, tab: "OF" },
    { id: "of6",  name: "Mike Trout",        team: "Angels",   credits: 8.8, tab: "OF" },
    { id: "of7",  name: "Kyle Tucker",       team: "Astros",   credits: 8.6, tab: "OF" },
    { id: "of8",  name: "Randy Arozarena",   team: "Rays",     credits: 8.4, tab: "OF" },
    { id: "of9",  name: "George Springer",   team: "Blue Jays",credits: 8.2, tab: "OF" },
    { id: "of10", name: "Teoscar Hernández", team: "Mariners", credits: 8.0, tab: "OF" },
  ],
};

const PlayersListJoinScreen = () => {
  const [selectedTab, setSelectedTab] = useState("P");
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const router = useRouter();

  // helpers based on current selection
  const countByTab = (tab) => selectedPlayers.filter((p) => p.tab === tab).length;
  const totalCredits = selectedPlayers.reduce((sum, p) => sum + p.credits, 0);

  const isTeamValid = () =>
    countByTab("P") === TEAM_LIMITS.P &&
    countByTab("C") === TEAM_LIMITS.C &&
    countByTab("IF") === TEAM_LIMITS.IF &&
    countByTab("OF") === TEAM_LIMITS.OF &&
    totalCredits <= MAX_CREDITS;

  const togglePlayerSelection = (player) => {
    setSelectedPlayers((prev) => {
      if (prev.some((p) => p.id === player.id)) {
        return prev.filter((p) => p.id !== player.id);
      }

      const countInRole = prev.filter((p) => p.tab === player.tab).length;
      if (countInRole >= TEAM_LIMITS[player.tab]) {
        Alert.alert("Limit Reached", ALERT_TEXT[player.tab]);
        return prev;
      }

      const newTotalCredits = prev.reduce((sum, p) => sum + p.credits, 0) + player.credits;
      if (newTotalCredits > MAX_CREDITS) {
        Alert.alert("Credit Limit", "your player credits is insufficient to select this player");
        return prev;
      }

      return [...prev, player];
    });
  };

  const renderPlayer = ({ item }) => {
    const isSelected = selectedPlayers.some((p) => p.id === item.id);
    return (
      <TouchableOpacity
        style={[styles.playerCard, isSelected && styles.selectedCard]}
        onPress={() => togglePlayerSelection(item)}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.team}>{item.team}</Text>
        <Text style={styles.credit}>Credits: {item.credits}</Text>
        <Text style={styles.addRemove}>{isSelected ? "Remove" : "Add"}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
              {tab} ({countByTab(tab)}/{TEAM_LIMITS[tab]})
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Players list */}
      <FlatList
        data={DUMMY_PLAYERS[selectedTab]}
        renderItem={renderPlayer}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.preview}>
          Selected: {selectedPlayers.length}/10 | Credits: {totalCredits}/{MAX_CREDITS}
        </Text>
        <TouchableOpacity
          style={[styles.nextButton, !isTeamValid() && { backgroundColor: "#aaa" }]}
          disabled={!isTeamValid()}
          onPress={() =>
            router.push({
              pathname: "/PlayerPreviewPage",
              params: { players: JSON.stringify(selectedPlayers) },
            })
          }
        >
          <Text style={styles.nextText}>NEXT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PlayersListJoinScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  tabs: { flexDirection: "row", justifyContent: "space-around", padding: 10 },
  tab: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, backgroundColor: "#eee" },
  activeTab: { backgroundColor: "#007bff" },
  tabText: { color: "#000" },
  activeTabText: { color: "#fff", fontWeight: "bold" },
  list: { padding: 10 },
  playerCard: { backgroundColor: "#f5f5f5", padding: 12, borderRadius: 10, marginBottom: 10 },
  selectedCard: { backgroundColor: "#cce5ff" },
  name: { fontSize: 16, fontWeight: "bold" },
  team: { fontSize: 14, color: "#666" },
  credit: { fontSize: 14, color: "#333", marginTop: 4 },
  addRemove: { color: "#007bff", marginTop: 5 },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  preview: { fontSize: 16 },
  nextButton: { backgroundColor: "#007bff", paddingVertical: 8, paddingHorizontal: 20, borderRadius: 10 },
  nextText: { color: "#fff", fontWeight: "bold" },
});
