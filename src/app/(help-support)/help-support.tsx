import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";
import { Ionicons, MaterialIcons, Entypo } from "@expo/vector-icons";
import { router } from "expo-router";

const HelpSupportPage = () => {
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const faqs = [
    "I haven't received my withdrawal money. What should I do?",
    "I can't see my added money. What should I do?",
    "How do I withdraw my winnings?",
    "I want to withdraw. How do I verify?",
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#00FFFF",
          padding: 15,
        }}
      >
        <TouchableOpacity onPress={() => router.push("/Home")}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginLeft: 10 }}>
          24x7 Help and Support
        </Text>
      </View>

      <ScrollView style={{ padding: 15 }}>
        {/* No Recent Activity Box */}
        <View
          style={{
            backgroundColor: "#F5F5F5",
            padding: 20,
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>
            No recent activity yet to show
          </Text>
          <Text style={{ textAlign: "center", color: "#555", marginTop: 5 }}>
            All the activities related to deposits and withdrawals can be shown
            here.
          </Text>
        </View>

        {/* Most Asked Questions Box */}
        <View
          style={{ marginTop: 20, backgroundColor: "#F5F5F5", padding: 15, borderRadius: 10 }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 16, marginBottom: 10 }}>
            Most Asked Questions
          </Text>
          {faqs.map((question, index) => (
            <TouchableOpacity key={index} onPress={() => setSelectedQuestion(question)}>
              <Text style={{ color: "#414a4c", marginBottom: 10 }}>{question}</Text>
              <View style={{ height: 1, backgroundColor: "#ccc", opacity: 0.2 }} />
            </TouchableOpacity>
          ))}

          {/* Browse Topics */}
          <TouchableOpacity style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
            <MaterialIcons name="list" size={24} color="black" />
            <Text style={{ fontWeight: "bold", marginLeft: 10 }}>Browse all topics</Text>
            <Ionicons name="chevron-forward" size={20} color="black" style={{ marginLeft: "auto" }} />
          </TouchableOpacity>
        </View>

        {/* View Past Tickets */}
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: "#F5F5F5",
            padding: 15,
            borderRadius: 10,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>View Past Tickets</Text>
          <Ionicons name="chevron-forward" size={20} color="black" style={{ marginLeft: "auto" }} />
        </TouchableOpacity>

        {/* Didn't find what you were looking for? */}
        <Text style={{ textAlign: "center", marginVertical: 20, color: "#555" }}>
          Didn't find what you were looking for?
        </Text>
        <TouchableOpacity
          style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 10, backgroundColor: "#007BFF", borderRadius: 5, marginLeft: 95, marginRight: 95 }}
        >
          <Entypo name="new-message" size={20} color="white" />
          <Text style={{ color: "white", fontWeight: "bold", marginLeft: 5 }}>Write to Us</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* FAQ Answer Modal */}
      <Modal visible={!!selectedQuestion} transparent animationType="slide">
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.5)" }}>
          <View
            style={{
              backgroundColor: "#fff",
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              height: "30%",
            }}
          >
            <TouchableOpacity onPress={() => setSelectedQuestion(null)}>
              <Ionicons name="close" size={24} color="black" />
            </TouchableOpacity>
            <View style={{ height: 1, backgroundColor: "#ccc", opacity: 0.2, marginVertical: 10 }} />
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>{selectedQuestion}</Text>
            <Text style={{ color: "#555", marginTop: 10 }}>Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.</Text>
            <View style={{ height: 1, backgroundColor: "#ccc", opacity: 0.2, marginVertical: 10 }} />
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <Text style={{ fontWeight: "bold" }}>Was this helpful?</Text>
              <View style={{ flexDirection: "row" }}>
                <Ionicons name="thumbs-up-outline" size={24} color="black" style={{ marginRight: 10 }} />
                <Ionicons name="thumbs-down-outline" size={24} color="black" />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HelpSupportPage;
