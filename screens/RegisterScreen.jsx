import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
import { Ionicons, FontAwesome5, FontAwesome6 } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Role Selector Button Component
const RoleSelectorButton = ({ role, isSelected, onPress, iconName }) => {
  return (
    <TouchableOpacity
      style={[
        styles.roleButton,
        isSelected ? styles.roleButtonSelected : styles.roleButtonUnselected,
      ]}
      onPress={() => onPress(role)}
      activeOpacity={0.8}
    >
      <Ionicons
        name={iconName}
        size={24}
        color={isSelected ? "#003580" : "#6B7280"}
      />
      <Text
        style={[
          styles.roleText,
          isSelected ? styles.roleTextSelected : styles.roleTextUnselected,
        ]}
      >
        {role}
      </Text>
    </TouchableOpacity>
  );
};

export default function RegisterScreen({ navigation }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false); // ✅ Toggle for confirm field
  const [userRole, setLocalRole] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLoginPress = () => {
    navigation.navigate("Login");
  };

  const handleRegisterPress = async () => {
    if (!userRole) {
      Alert.alert("Missing Role", "Please select your role (Owner or Renter)");
      return;
    }
    if (!fullName || !email || !password || !confirmPassword) {
      Alert.alert("Missing Fields", "Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Password Mismatch", "Passwords do not match.");
      return;
    }

    try {
      const newUser = { name: fullName, email, password, role: userRole };
      const storedUsers = await AsyncStorage.getItem("registeredUsers");
      const users = storedUsers ? JSON.parse(storedUsers) : [];

      const existingUser = users.find((u) => u.email === email);
      if (existingUser) {
        Alert.alert("Already Registered", "This email is already in use.");
        return;
      }

      users.push(newUser);
      await AsyncStorage.setItem("registeredUsers", JSON.stringify(users));

      Alert.alert(
        "Registration Successful 🎉",
        "Your account has been created successfully!",
        [{ text: "OK", onPress: () => navigation.navigate("Login") }]
      );
    } catch (error) {
      Alert.alert("Error", "Something went wrong while registering.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.title}>Create Account</Text>

            {/* Role Selector */}
            <Text style={styles.label}>Select Your Role</Text>
            <View style={styles.roleSelectorContainer}>
              <RoleSelectorButton
                role="Renter"
                isSelected={userRole === "Renter"}
                onPress={setLocalRole}
                iconName="car-outline"
              />
              <RoleSelectorButton
                role="Owner"
                isSelected={userRole === "Owner"}
                onPress={setLocalRole}
                iconName="business-outline"
              />
            </View>

            {/* Full Name */}
            <Text style={[styles.label, { marginTop: 15 }]}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#999"
              value={fullName}
              onChangeText={setFullName}
            />

            {/* Email */}
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, { paddingRight: 50 }]}
                placeholder="Create your password"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={20}
                  color="#777"
                />
              </TouchableOpacity>
            </View>

            {/* ✅ Added Confirm Password Field */}
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, { paddingRight: 50 }]}
                placeholder="Confirm your password"
                placeholderTextColor="#999"
                secureTextEntry={!showConfirm}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowConfirm(!showConfirm)}
              >
                <Ionicons
                  name={showConfirm ? "eye-off" : "eye"}
                  size={20}
                  color="#777"
                />
              </TouchableOpacity>
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegisterPress}
            >
              <Text style={styles.registerText}>Sign up</Text>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.or}>Or continue with</Text>
              <View style={styles.line} />
            </View>

            {/* Social Row */}
            <View style={styles.socialRow}>
              <TouchableOpacity style={styles.socialIconBox}>
                <FontAwesome5 name="google" size={18} color="#003580" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialIconBox}>
                <FontAwesome5 name="facebook-f" size={18} color="#003580" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialIconBox}>
                <FontAwesome5 name="linkedin-in" size={18} color="#003580" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialIconBox}>
                <FontAwesome6 name="x-twitter" size={18} color="#003580" />
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <TouchableOpacity onPress={handleLoginPress}>
              <Text style={styles.footerText}>
                Already have an account? <Text style={styles.link}>Login</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 30,
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 25,
    color: "#1a1a1a",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4b5563",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
  },
  passwordContainer: { position: "relative" },
  eyeIcon: { position: "absolute", right: 15, top: 12 },
  roleSelectorContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 10,
  },
  roleButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  roleButtonUnselected: {
    borderColor: "#e5e7eb",
    backgroundColor: "#fff",
  },
  roleButtonSelected: {
    borderColor: "#003580",
    backgroundColor: "#f0f4ff",
  },
  roleText: { marginLeft: 8, fontSize: 14, fontWeight: "600" },
  roleTextUnselected: { color: "#6B7280" },
  roleTextSelected: { color: "#003580" },
  registerButton: {
    backgroundColor: "#003580",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    marginTop: 10,
  },
  registerText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: "#e5e7eb" },
  or: { marginHorizontal: 10, color: "#9ca3af", fontSize: 12 },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  socialIconBox: {
    width: "22%",
    aspectRatio: 1.5,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
  footerText: { textAlign: "center", color: "#6b7280", fontSize: 14 },
  link: { color: "#003580", fontWeight: "bold", textDecorationLine: "underline" },
});