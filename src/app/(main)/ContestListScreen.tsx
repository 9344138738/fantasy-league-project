import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

interface Distribution {
  rank: string;
  winners: number;
  prize: number;
}

interface Contest {
  id: string;
  type: string;
  entries: number;
  entryFee: number;
  totalAmount: number;
  prizeMoney: number;
  winnerPercent?: number;
  spotsLeft?: number;
  totalSpots?: number;
  distribution: Distribution[];
}

const contests = [
  {
    id: '1',
    type: 'Mega Contest',
    entries: 3176,
    entryFee: 29,
    totalAmount: 70000,
    prizeMoney: 14000,
    winnerPercent: 50,
    spotsLeft: 3112,
    totalSpots: 3176,
    distribution: [
      { rank: '1', winners: 1, prize: 14000 },
      { rank: '2', winners: 1, prize: 3000 },
      { rank: '3', winners: 1, prize: 900 },
      { rank: '4', winners: 1, prize: 600 },
      { rank: '5', winners: 1, prize: 500 },
      { rank: '6', winners: 1, prize: 170 },
      { rank: '7', winners: 1, prize: 130 },
      { rank: '8', winners: 1, prize: 110 },
      { rank: '9', winners: 1, prize: 100 },
      { rank: '10', winners: 1, prize: 90 },
      { rank: '11 - 13', winners: 3, prize: 80 },
      { rank: '14 - 17', winners: 4, prize: 70 },
      { rank: '18 - 160', winners: 143, prize: 58 },
      { rank: '161 - 1,594', winners: 1434, prize: 29 },
    ],
  },
  {
    id: '2',
    type: 'Head-to-Head',
    entries: 2,
    entryFee: 999,
    totalAmount: 1998,
    prizeMoney: 3800,
    winnerPercent: 50,
    spotsLeft: 0,
    totalSpots: 2,
    distribution: [
      { rank: '1', winners: 1, prize: 1900 },
      { rank: '2', winners: 1, prize: 0 },
    ],
  },
  {
    id: '3',
    type: 'Multiplier Contest',
    entries: 500,
    entryFee: 299,
    totalAmount: 120000,
    prizeMoney: 20000,
    winnerPercent: 40,
    spotsLeft: 150,
    totalSpots: 500,
    distribution: [
      { rank: '1', winners: 1, prize: 20000 },
      { rank: '2 - 5', winners: 4, prize: 4000 },
      { rank: '6 - 10', winners: 5, prize: 2500 },
      { rank: '11 - 50', winners: 40, prize: 900 },
      { rank: '51 - 200', winners: 150, prize: 299 },
    ],
  },
  {
    id: '4',
    type: 'Practice Contest',
    entries: 100,
    entryFee: 0,
    totalAmount: 0,
    prizeMoney: 0,
    winnerPercent: 0,
    spotsLeft: 30,
    totalSpots: 100,
    distribution: [],
  },
  {
    id: '5',
    type: 'Winner Takes All',
    entries: 10,
    entryFee: 199,
    totalAmount: 1990,
    prizeMoney: 1800,
    winnerPercent: 10,
    spotsLeft: 5,
    totalSpots: 10,
    distribution: [
      { rank: '1', winners: 1, prize: 1800 },
      { rank: '2 - 10', winners: 9, prize: 0 },
    ],
  },
  {
    id: '6',
    type: 'Grand Contest',
    entries: 2000,
    entryFee: 49,
    totalAmount: 98000,
    prizeMoney: 25000,
    winnerPercent: 45,
    spotsLeft: 200,
    totalSpots: 2000,
    distribution: [
      { rank: '1', winners: 1, prize: 25000 },
      { rank: '2', winners: 1, prize: 8000 },
      { rank: '3', winners: 1, prize: 5000 },
      { rank: '4 - 10', winners: 7, prize: 1200 },
      { rank: '11 - 100', winners: 90, prize: 300 },
      { rank: '101 - 900', winners: 800, prize: 49 },
    ],
  },
];


const ContestCard: React.FC<{ item: Contest }> = ({ item }) => {
  return ( 
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/ContestDetailsScreen"
,
          params: {
            contestName: item.type,
            prizePool: item.totalAmount.toString(),
            maxPrize: item.prizeMoney.toString(),
            distribution: JSON.stringify(item.distribution),
          },
        })
      }
    >
      <View style={styles.headerRow}>
        <Text style={styles.title}>{item.type}</Text>
        <View style={styles.entryFeeButton}>
          <Text style={styles.entryFeeText}>₹{item.entryFee}</Text>
        </View>
      </View>
      <Text style={styles.subtitle}>₹{item.totalAmount.toLocaleString()}</Text>
      {item.spotsLeft !== undefined && item.totalSpots !== undefined && (
        <Text style={styles.spotsLeft}>
          {item.spotsLeft} Left / {item.totalSpots} Spots
        </Text>
      )}
      <Text style={styles.details}>
        🏆 ₹{item.prizeMoney.toLocaleString()} | {item.winnerPercent || 0}% Winners
      </Text>
    </TouchableOpacity>
  );
};

const ContestListScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      {contests.map((item) => (
        <ContestCard key={item.id} item={item} />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#000',
  },
  card: {
    backgroundColor: '#1c1c1e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 5,
  },
  spotsLeft: {
    color: 'red',
    marginVertical: 4,
  },
  details: {
    color: '#ccc',
    fontSize: 13,
  },
  entryFeeButton: {
    backgroundColor: '#00c853',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  entryFeeText: {
    color: '#fff',
    fontWeight: '600',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default ContestListScreen;
