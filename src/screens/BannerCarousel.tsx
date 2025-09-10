import React, { useState, useEffect, useRef } from "react";
import { View, Image, StyleSheet, ScrollView, Dimensions } from "react-native";

const ads = [
  { id: 1, image: "https://i.imgur.com/jYLS4Sv.jpg" },
  { id: 2, image: "https://i.imgur.com/qK5oFXl.jpg" },
  { id: 3, image: "https://i.imgur.com/4NZUkae.jpg" },
  { id: 4, image: "https://i.imgur.com/WEidVJh.jpg" },
];

const { width } = Dimensions.get("window");

const BannerCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % ads.length; // Loop back to first ad
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={styles.container}>
      {/* Banner ScrollView */}
      <ScrollView
        horizontal
        pagingEnabled
        ref={scrollViewRef}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(event) => {
          const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(newIndex);
        }}
      >
        {ads.map((ad) => (
          <View key={ad.id} style={styles.bannerWrapper}>
            <Image source={{ uri: ad.image }} style={styles.banner} />
          </View>
        ))}
      </ScrollView>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {ads.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index ? styles.activeDot : {}]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    alignItems: "center",
  },
  bannerWrapper: {
    width: width - 32, // Slight padding for a clean look
    height: 60,
    borderRadius: 12, // Rounded corners for squircle effect
    overflow: "hidden", // Ensures the image respects borderRadius
    marginHorizontal: 16,
  },
  banner: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  dotsContainer: {
    flexDirection: "row",
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: "#007AFF",
  },
});

export default BannerCarousel;
