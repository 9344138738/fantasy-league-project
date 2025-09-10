import React, { useState } from "react";
import { View, FlatList, RefreshControl, StyleSheet, Text } from "react-native";
import NewsCard from "./NewsCard";
import newsData from "./NewsData";

const MainNews = () => {
  const [news, setNews] = useState(newsData.slice(0, 5)); // Load first 5 news articles
  const [refreshing, setRefreshing] = useState(false);

  // Simulate loading more news articles
  const loadMoreNews = () => {
    setRefreshing(true);
    setTimeout(() => {
      const newNews = newsData.slice(news.length, news.length + 5); // Load next 5 articles
      setNews([...news, ...newNews]);
      setRefreshing(false);
    }, 1500); // Simulate network delay
  };

  return (
    <View style={styles.container}>
      {/* Featured News Heading */}
      <View style={styles.headingContainer}>
        <Text style={styles.heading}>Featured News</Text>
        <View style={styles.underline} />
      </View>

      <FlatList
        data={news}
        renderItem={({ item }) => (
          <NewsCard
            title={item.title}
            description={item.description}
            image={item.image}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={loadMoreNews}
            colors={["#6FD9CF"]} // Customize the loading spinner color
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5", // Light gray background
  },
  headingContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  underline: {
    height: 4,
    width: 147, // Only under text
    backgroundColor: "#6FD9CF", // Same color as refresh control
    borderRadius: 2,
    marginTop: 4,
  },
});

export default MainNews;
