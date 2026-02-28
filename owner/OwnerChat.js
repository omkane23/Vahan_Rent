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
import TopBar from "../src/components/common/TopBar"; // Assuming path is correct

// --- Dummy Chat List (Frontend Only) ---
const CHAT_CONTACTS = [
  {
    id: "1",
    name: "Rohan Sharma (Renter)",
    car: "Hyundai i20",
    lastMessage: "Sure, will return by 10 AM.",
    time: "10:22 AM",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    id: "2",
    name: "Amit Desai (Owner)",
    car: "Tata Nexon EV",
    lastMessage: "Payment completed.",
    time: "Yesterday",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: "3",
    name: "Nisha Patel (Renter)",
    car: "Maruti Swift",
    lastMessage: "Thank you!",
    time: "Mon",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
  },
];

// --- Animated Chat Card Component (Updated) ---
const ChatCard = ({ chat, index, userRole }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Determine the border color based on the user's role
  const borderColor = userRole === "owner" ? "#4B44B9" : "#10B981"; // Owner: Blue, Renter: Green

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
          borderLeftColor: borderColor, // ✨ Dynamic Border Color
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
  // ✨ State to simulate the current user's role
  const [userRole, setUserRole] = useState("owner"); // Change to "renter" to see the difference

  const filtered = CHAT_CONTACTS.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.car.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <TopBar
        username={userRole === "owner" ? "Owner Amit" : "Renter Amit"}
        onNotificationPress={() => alert("Notifications")}
        onProfilePress={() => alert("Profile")}
      />

      <ScrollView style={{ flex: 1 }}>
        {/* Role Switcher (Optional, for demo) */}
        <View style={styles.roleToggleContainer}>
          <Text style={styles.roleToggleLabel}>Viewing chats as:</Text>
          <TouchableOpacity
            style={[
              styles.roleToggle,
              userRole === "owner" && styles.roleToggleActive,
            ]}
            onPress={() => setUserRole("owner")}
          >
            <Text style={styles.roleToggleText}>Owner 🚗</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.roleToggle,
              userRole === "renter" && styles.roleToggleActive,
            ]}
            onPress={() => setUserRole("renter")}
          >
            <Text style={styles.roleToggleText}>Renter 👤</Text>
          </TouchableOpacity>
        </View>
        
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
              <ChatCard chat={chat} index={index} userRole={userRole} /> {/* ✨ Pass role here */}
            </TouchableOpacity>
          ))}

          <View style={{ height: 80 }} />
        </View>
      </ScrollView>
    </View>
  );
}

// --- STYLES (Updated) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
  },
  // New Role Toggle Styles
  roleToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  roleToggleLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 10,
  },
  roleToggle: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
    marginLeft: 5,
  },
  roleToggleActive: {
    backgroundColor: '#4B44B9',
    elevation: 2,
  },
  roleToggleText: {
    color: '#1F2937',
    fontWeight: '700',
  },
  // End of New Styles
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
    // borderLeftColor is now set dynamically in the component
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