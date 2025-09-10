import React from 'react';
import { View, Text, FlatList, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; // Make sure to use expo-router

const matchesData = [
  { id: '1', league: 'KBO', teamA: 'KT Wiz', teamB: 'Samsung Lions', status: "Time's Up!", time: '', prize: '', players: [] },
  { id: '2', league: 'MLB', teamA: 'Los Angeles Dodgers', teamB: 'Toronto Blue Jays', status: 'Tomorrow', time: '7:40 AM', prize: '₹50,000+', players: ['S Ohtani', 'V Guerrero'] },
  { id: '3', league: 'KBO', teamA: 'Kia Tigers', teamB: 'NC Dinos', status: 'Tomorrow', time: '2:30 PM', prize: '', players: [] },
  { id: '4', league: 'MLB', teamA: 'Atlanta Braves', teamB: 'Miami Marlins', status: 'Tomorrow', time: '10:45 PM', prize: '', players: ['R Acuna'] },
  { id: '5', league: 'MLB', teamA: 'San Francisco Giants', teamB: 'Washington Nationals', status: '10 Aug', time: '1:35 AM', prize: '', players: [] },
  { id: '6', league: 'KBO', teamA: 'Lotte Giants', teamB: 'Doosan Bears', status: 'Tomorrow', time: '12:30 PM', prize: '', players: [] },
  { id: '7', league: 'MLB', teamA: 'Chicago Cubs', teamB: 'Boston Red Sox', status: 'Tomorrow', time: '3:40 AM', prize: '₹50,000+', players: ['C Bellinger', 'R Devers'] },
  { id: '8', league: 'MLB', teamA: 'New York Yankees', teamB: 'Houston Astros', status: 'Tomorrow', time: '5:10 AM', prize: '', players: ['A Judge'] },
  { id: '9', league: 'KBO', teamA: 'LG Twins', teamB: 'Hanwha Eagles', status: 'Tomorrow', time: '4:00 PM', prize: '', players: [] },
  { id: '10', league: 'MLB', teamA: 'Texas Rangers', teamB: 'Detroit Tigers', status: 'Tomorrow', time: '6:20 AM', prize: '₹100,000+', players: ['C Seager'] },
  { id: '11', league: 'MLB', teamA: 'Seattle Mariners', teamB: 'Cleveland Guardians', status: 'Tomorrow', time: '8:00 AM', prize: '', players: [] },
  { id: '12', league: 'MLB', teamA: 'Milwaukee Brewers', teamB: 'Philadelphia Phillies', status: 'Tomorrow', time: '9:30 AM', prize: '', players: ['B Harper'] },
  { id: '13', league: 'MLB', teamA: 'St. Louis Cardinals', teamB: 'Pittsburgh Pirates', status: 'Tomorrow', time: '10:10 AM', prize: '', players: [] },
  { id: '14', league: 'MLB', teamA: 'Tampa Bay Rays', teamB: 'Baltimore Orioles', status: 'Tomorrow', time: '11:00 AM', prize: '', players: ['W Franco'] },
  { id: '15', league: 'MLB', teamA: 'Colorado Rockies', teamB: 'Arizona Diamondbacks', status: 'Tomorrow', time: '12:40 PM', prize: '', players: [] },
  { id: '16', league: 'MLB', teamA: 'Kansas City Royals', teamB: 'Chicago White Sox', status: 'Tomorrow', time: '2:00 PM', prize: '', players: [] },
  { id: '17', league: 'MLB', teamA: 'Cincinnati Reds', teamB: 'San Diego Padres', status: 'Tomorrow', time: '3:15 PM', prize: '₹50,000+', players: ['E Cruz'] },
  { id: '18', league: 'MLB', teamA: 'Minnesota Twins', teamB: 'Oakland Athletics', status: 'Tomorrow', time: '4:30 PM', prize: '', players: [] },
  { id: '19', league: 'KBO', teamA: 'SSG Landers', teamB: 'Kiwoom Heroes', status: 'Tomorrow', time: '5:00 PM', prize: '', players: [] },
  { id: '20', league: 'MLB', teamA: 'New York Mets', teamB: 'Los Angeles Angels', status: 'Tomorrow', time: '6:45 PM', prize: '', players: ['M Trout'] },
];

const MatchCard = ({ match }: { match: any }) => {
  const router = useRouter();
  return (
    <TouchableOpacity onPress={() => router.push('/ContestListScreen')} style={styles.card}>
      <Text style={styles.league}>{match.league}</Text>
      <View style={styles.teamsRow}>
  <Text style={[styles.team, { textAlign: 'left' }]}>{match.teamA}</Text>
  <Text style={styles.vs}>vs</Text>
  <Text style={[styles.team, { textAlign: 'right' }]}>{match.teamB}</Text>
</View>

      <Text style={styles.status}>{match.status} {match.time}</Text>
      {!!match.prize && <Text style={styles.prize}>{match.prize}</Text>}
      {!!match.players.length && <Text style={styles.players}>{match.players.join(', ')}</Text>}
    </TouchableOpacity>
  );
};

export default function UpcomingMatches() {
  return (
    <ScrollView style={styles.container}>
      <FlatList
        data={matchesData}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MatchCard match={item} />}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'skyblue', padding: 10 },
  card: { backgroundColor: 'white', borderRadius: 10, padding: 10, marginVertical: 8, elevation: 3 },
  league: { fontSize: 12, color: 'gray', marginBottom: 4 },
  teamsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5, justifyContent: 'space-between' },
  team: { fontSize: 16, fontWeight: '600', flex: 1 },
  vs: { fontSize: 14, color: 'black', textAlign: 'center', flex: 1 },
  status: { fontSize: 13, color: 'darkblue', marginBottom: 4 },
  prize: { fontSize: 14, color: 'green', fontWeight: 'bold' },
  players: { fontSize: 12, color: 'gray' }
});

