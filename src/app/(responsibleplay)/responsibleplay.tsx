import React, { useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, Dimensions, Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/FontAwesome"; // Icons for replacement

const { width } = Dimensions.get("window");

// Image Carousel Data
const carouselImages = [
  "https://i.imgur.com/jYLS4Sv.jpg",
  "https://i.imgur.com/qK5oFXl.jpg",
  "https://i.imgur.com/4NZUkae.jpg",
  "https://i.imgur.com/WEidVJh.jpg",
];

const ResponsiblePlay = () => {
  const navigation = useNavigation();
  const scrollX = useRef(new Animated.Value(0)).current;

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false }
  );

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Responsible Play</Text>
      </View>

      <ScrollView>
        {/* Image Carousel */}
        <View style={styles.carouselContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
          >
            {carouselImages.map((image, index) => (
              <Image key={index} source={{ uri: image }} style={styles.carouselImage} />
            ))}
          </ScrollView>

          {/* Dots Indicator */}
          <View style={styles.dotsContainer}>
            {carouselImages.map((_, index) => {
              const opacity = scrollX.interpolate({
                inputRange: [
                  width * (index - 1),
                  width * index,
                  width * (index + 1),
                ],
                outputRange: [0.3, 1, 0.3], // Active dot brighter
                extrapolate: "clamp",
              });

              return <Animated.View key={index} style={[styles.dot, { opacity }]} />;
            })}
          </View>
        </View>

        {/* Set Alerts */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Set Alerts</Text>

          <TouchableOpacity style={styles.row}>
            <Icon name="credit-card" size={20} color="#000" style={styles.icon} />
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>Deposit Alerts</Text>
              <Text style={styles.itemDesc}>
                Get notified when your monthly deposits reach a set amount
              </Text>
            </View>
            <Icon name="chevron-right" size={15} color="#888" />
          </TouchableOpacity>

          <View style={styles.separator} />

          <TouchableOpacity style={styles.row}>
            <Icon name="money" size={20} color="#000" style={styles.icon} />
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>Loss Alerts</Text>
              <Text style={styles.itemDesc}>
                Get notified when your yearly loss reaches a set amount
              </Text>
            </View>
            <Icon name="chevron-right" size={15} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Set Limits */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Set Limits</Text>

          <TouchableOpacity style={styles.row}>
            <Icon name="clock-o" size={20} color="#000" style={styles.icon} />
            <View style={styles.textContainer}>
              <Text style={styles.itemTitle}>Take a Break</Text>
              <Text style={styles.itemDesc}>Restrict yourself from playing cash contests</Text>
            </View>
            <Icon name="chevron-right" size={15} color="#888" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 60,
    backgroundColor: "#00FFFF",
    elevation: 5, // Shadow effect for Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    position: "absolute",
    width: "100%",
    top: 0,
    zIndex: 10,
  },
  backButton: { position: "absolute", left: 15, padding: 10 },
  headerTitle: { fontSize: 18, fontWeight: "bold", textAlign: "center" },

  carouselContainer: { alignItems: "center", marginTop: 70, marginBottom: 20 },
  carouselImage: { width: width * 0.9, height: 150, borderRadius: 10 },

  dotsContainer: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#007AFF", marginHorizontal: 4 },

  box: { backgroundColor: "#fff", borderRadius: 10, padding: 15, marginHorizontal: 10, marginBottom: 15 },
  boxTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  icon: { width: 30 },
  textContainer: { flex: 1, marginLeft: 10 },
  itemTitle: { fontSize: 14, fontWeight: "bold" },
  itemDesc: { fontSize: 12, color: "#666" },
  separator: { height: 1, backgroundColor: "#ddd", marginVertical: 5 },
});

export default ResponsiblePlay;
