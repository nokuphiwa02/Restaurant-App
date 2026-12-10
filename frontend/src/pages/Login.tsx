
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";

import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "expo-router";

import type { AppDispatch, RootState } from "../../store";
import { loginUser } from "../redux/authSlice";

import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";

import type { LoginData } from "../types/auth.types";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const { loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [form, setForm] = useState<LoginData>({
    email: "",
    password: "",
  });

  const handleChange = (field: keyof LoginData, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return;
    }

    try {
      await dispatch(loginUser(form)).unwrap();

      Alert.alert("Welcome!", "Login successful.", [
        {
          text: "Continue",
          onPress: () => router.replace("/home"),
        },
      ]);
    } catch (err) {
      Alert.alert("Login failed", String(err));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>
          Log in to continue ordering your favourite meals.
        </Text>
      </View>

      <AuthInput
        label="Email"
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={form.email}
        onChangeText={(value) => handleChange("email", value)}
      />

      <AuthInput
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
        value={form.password}
        onChangeText={(value) => handleChange("password", value)}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <AuthButton
        title="Login"
        onPress={handleLogin}
        loading={loading}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.registerText}>Register</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFF8F5",
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 35,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#472D2D",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#88736D",
    lineHeight: 22,
  },
  error: {
    color: "#D32F2F",
    fontSize: 13,
    marginTop: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  footerText: {
    color: "#88736D",
    fontSize: 14,
  },
  registerText: {
    color: "#D96C55",
    fontSize: 14,
    fontWeight: "700",
  },
});
