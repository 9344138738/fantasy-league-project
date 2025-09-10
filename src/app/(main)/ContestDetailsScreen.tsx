import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

const ContestsDetailsScreen: React.FC = () => {
  const { contestName, prizePool, maxPrize, distribution } = useLocalSearchParams();

  const parsedPrizePool = parseInt(prizePool as string, 10);
  const parsedMaxPrize = parseInt(maxPrize as string, 10);
  const parsedDistribution = distribution ? JSON.parse(distribution as string) : [];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{contestName}</Text>
      <Text style={styles.text}>Prize Pool: ₹{parsedPrizePool}</Text>
      <Text style={styles.text}>Max Prize: ₹{parsedMaxPrize}</Text>

      <Text style={styles.subtitle}>Prize Distribution:</Text>
      {parsedDistribution.length === 0 ? (
        <Text style={styles.text}>No prize distribution available.</Text>
      ) : (
        parsedDistribution.map((item: any, index: number) => (
          <Text key={index} style={styles.text}>
            Rank {item.rank}: ₹{item.amount}
          </Text>
        ))
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: '/playerslistJoinscreen',
          })
        }
      >
        <Text style={styles.buttonText}>Join</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ContestsDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    marginBottom: 4,
  },
  button: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#007BFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
