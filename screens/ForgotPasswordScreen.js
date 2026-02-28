import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  const handleResetPress = () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address.");
      return;
    }
    
    // UI logic only: Simulating a success message
    Alert.alert(
      "Reset Link Sent",
      "If an account exists for this email, you will receive password reset instructions shortly.",
      [{ text: "Back to Login", onPress: () => navigation.navigate("Login") }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>

        <Text style={styles.title}>Reset Password</Text>
        
        <Text style={styles.description}>
          Enter the email associated with your account and we'll send an email with instructions to reset your password.
        </Text>

        {/* Email Field */}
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

        {/* Submit Button */}
        <TouchableOpacity 
          style={styles.resetButton} 
          onPress={handleResetPress}
          activeOpacity={0.8}
        >
          <Text style={styles.resetText}>Send Reset Link</Text>
        </TouchableOpacity>

        {/* Footer */}
        <TouchableOpacity 
          onPress={() => navigation.navigate("Login")}
          style={styles.footer}
        >
          <Text style={styles.footerText}>
            Remember your password? <Text style={styles.link}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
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
  backButton: {
    marginBottom: 20,
    width: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 10,
    color: "#1a1a1a",
  },
  description: {
    fontSize: 15,
    color: "#6b7280",
    lineHeight: 22,
    marginBottom: 30,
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
    marginBottom: 25,
  },
  resetButton: {
    backgroundColor: "#003580",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 20,
  },
  resetText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  footer: {
    marginTop: 10,
    alignItems: "center",
  },
  footerText: {
    color: "#6b7280",
    fontSize: 14,
  },
  link: {
    color: "#003580",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});