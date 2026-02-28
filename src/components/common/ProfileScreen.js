import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import TopBar from "./TopBar";
// You might need to install this if not already present:
// expo install @expo/vector-icons
import { MaterialIcons } from '@expo/vector-icons'; 

export default function ProfileScreen({ navigation, setIsLoggedIn, userData }) {
  const [user, setUser] = useState(userData || { name: "", email: "", role: "" });
  const [profileImage, setProfileImage] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ---------------------- LOAD USER & IMAGE ----------------------
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("userData");
        if (storedUser) setUser(JSON.parse(storedUser));

        const savedImage = await AsyncStorage.getItem("profileImage");
        if (savedImage) setProfileImage(savedImage);
      } catch (error) {
        console.log("Loading error:", error);
      }
    };

    loadData();

    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  // ---------------------- IMAGE PICKER HANDLER ----------------------
  const pickImage = () => {
    Alert.alert(
      "Update Profile Photo",
      "Choose an option",
      [
        { text: "Camera", onPress: openCamera },
        { text: "Gallery", onPress: openGallery },
        {
          text: "Choose Avatar",
          onPress: () => navigation.navigate("AvatarPicker", { setProfileImage }),
        },
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  const saveImage = async (uri) => {
    setProfileImage(uri);
    await AsyncStorage.setItem("profileImage", uri);
  };

  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) saveImage(result.assets[0].uri);
  };

  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) saveImage(result.assets[0].uri);
  };

  // ---------------------- LOGOUT HANDLER ----------------------
  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem("userData");
            await AsyncStorage.removeItem("profileImage");
            setIsLoggedIn(false);
          },
        },
      ]
    );
  };

  // ---------------------- RENDER ----------------------
  return (
    <View style={styles.container}>
      <TopBar
        username={user.name || "User"}
        onNotificationPress={() => alert("Notifications")}
        onProfilePress={() => alert("Already on Profile")}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* HEADER */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          {/* 🟣 PROFILE IMAGE */}
          <TouchableOpacity onPress={pickImage} style={styles.avatarContainer}>
            <View style={styles.avatarPlaceholder}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImage} />
              ) : (
                <Text style={styles.profileIcon}>👤</Text>
              )}
            </View>
            {/* Camera Icon Overlay */}
            <View style={styles.cameraIconContainer}>
              <MaterialIcons name="camera-alt" size={24} color="white" />
            </View>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>{user.name || "User Profile"}</Text>
          <Text style={styles.headerSubtitle}>
            Manage your details and verification status.
          </Text>
        </Animated.View>

        {/* TITLE */}
        <Animated.Text style={[styles.contentTitle, { opacity: fadeAnim }]}>
          Account Details & Verification
        </Animated.Text>

        {/* USER INFO CARD */}
        <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
          {renderInfo("Name", user.name)}
          {renderInfo("Email", user.email)}
          {renderInfo("Role", user.role)}
        </Animated.View>

        {/* KYC BUTTON */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("KYCFlow", { userRole: user.role })}
          >
            <Text style={styles.buttonText}>⚡ Start KYC Verification</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* LOGOUT */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
            <Text style={styles.buttonText}>🚪 Logout</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// ---------------------- REUSABLE RENDER FUNCTION ----------------------
const renderInfo = (label, value) => (
  <View style={styles.infoRow}>
    <Text style={styles.label}>{label}:</Text>
    <Text style={styles.value}>{value || "—"}</Text>
  </View>
);

// ---------------------- STYLES ----------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9FC" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },

  header: {
    paddingVertical: 30,
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    elevation: 5,
    marginTop: 10,
  },

  // New style for the container around avatar and camera icon
  avatarContainer: {
    position: 'relative', // Needed for absolute positioning of camera icon
    width: 90,
    height: 90,
    marginBottom: 10,
  },

  avatarPlaceholder: {
    width: "100%", // Take full width of avatarContainer
    height: "100%", // Take full height of avatarContainer
    borderRadius: 45,
    backgroundColor: "#E0E7FF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#4B44B9",
  },

  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: 45,
  },

  profileIcon: { fontSize: 40 },

  // New style for the camera icon overlay
  cameraIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4B44B9',
    borderRadius: 15,
    padding: 5,
    borderWidth: 2,
    borderColor: '#fff',
    elevation: 6,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1E3A8A",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },

  contentTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4B5563",
    marginTop: 25,
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 25,
    borderLeftWidth: 5,
    borderLeftColor: "#4B44B9",
    elevation: 4,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  label: { color: "#6B7280", fontWeight: "500", fontSize: 14 },
  value: { fontSize: 16, fontWeight: "700", color: "#111827" },

  button: {
    backgroundColor: "#4B44B9",
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 15,
    elevation: 5,
  },

  logoutButton: {
    backgroundColor: "#FF5757",
  },

  buttonText: { color: "#fff", fontWeight: "800", fontSize: 17 },
});