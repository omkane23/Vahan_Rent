import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Animated,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TopBar from "../src/components/common/TopBar";

// --- Dummy Chat List (Frontend Only) ---
const CHAT_CONTACTS = [
  {
    id: "1",
    name: "Rohan Sharma",
    car: "Hyundai i20",
    lastMessage: "Sure, will return by 10 AM.",
    time: "10:22 AM",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: "2",
    name: "Amit Desai",
    car: "Tata Nexon EV",
    lastMessage: "Payment completed.",
    time: "Yesterday",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: "3",
    name: "Nisha Patel",
    car: "Maruti Swift",
    lastMessage: "Thank you!",
    time: "Mon",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
  },
];

// --- Animated Chat Card Component ---
const ChatCard = ({ chat, index }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 450,
      delay: 120 + index * 120,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.chatCard,
        {
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        },
      ]}
    >
      {/* Profile Photo */}
      <Image source={{ uri: chat.avatar }} style={styles.avatar} />

      {/* Contact Details */}
      <View style={{ flex: 1 }}>
        <Text style={styles.chatName}>{chat.name}</Text>
        <Text style={styles.carName}>{chat.car}</Text>
        <Text style={styles.lastMessage}>{chat.lastMessage}</Text>
      </View>

      {/* Time */}
      <Text style={styles.time}>{chat.time}</Text>
    </Animated.View>
  );
};

export default function ChatList() {
  const [search, setSearch] = useState("");

  const filtered = CHAT_CONTACTS.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.car.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <TopBar
        username="Amit"
        onNotificationPress={() => alert("Notifications")}
        onProfilePress={() => alert("Profile")}
      />

      <ScrollView style={{ flex: 1 }}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#6B7280" />
          <TextInput
            style={{ marginLeft: 10, flex: 1 }}
            placeholder="Search by name or car..."
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Chat List */}
        <View style={{ padding: 18 }}>
          {filtered.map((chat, index) => (
            <TouchableOpacity
              key={chat.id}
              onPress={() => alert(`Opening chat with ${chat.name}`)}
            >
              <ChatCard chat={chat} index={index} />
            </TouchableOpacity>
          ))}

          <View style={{ height: 80 }} />
        </View>
      </ScrollView>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },
  searchBox: {
    marginTop: 10,
    marginHorizontal: 18,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    elevation: 3,
    shadowOpacity: 0.08,
  },
  chatCard: {
    backgroundColor: "#fff",
    flexDirection: "row",
    padding: 16,
    marginBottom: 15,
    borderRadius: 15,
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 7,
    borderLeftWidth: 5,
    borderLeftColor: "#2563EB",
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15,
  },
  chatName: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  carName: {
    color: "#374151",
    fontWeight: "600",
    marginTop: 2,
  },
  lastMessage: {
    color: "#6B7280",
    fontSize: 13,
    marginTop: 4,
  },
  time: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 5,
  },
});
