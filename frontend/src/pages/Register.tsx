
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../store";
import { registerUser } from "../redux/authSlice";

import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";

import type { RegisterData } from "../types/auth.types";
export default function Register() {
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const [form, setForm] = useState<RegisterData>({
    name: "",
    surname: "",
    email: "",
    password: "",
    contact_number: "",
    address: "",
  });

  const handleChange = (
    field: keyof RegisterData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleRegister = async () => {
    const { name, surname, email, password, contact_number, address } = form;

    if (!name || !surname || !email || !password || !contact_number || !address) {
      Alert.alert("Missing fields", "Please complete all fields.");
      return;
    }

    try {
      await dispatch(registerUser(form)).unwrap();

      Alert.alert(
        "Registration successful",
        "Your account has been created. You can now log in."
      );
    } catch (err) {
      Alert.alert("Registration failed", String(err));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Register to start ordering your favourite meals.
        </Text>
      </View>

      <AuthInput
        label="Name"
        placeholder="Enter your name"
        value={form.name}
        onChangeText={(value) => handleChange("name", value)}
      />

      <AuthInput
        label="Surname"
        placeholder="Enter your surname"
        value={form.surname}
        onChangeText={(value) => handleChange("surname", value)}
      />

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

      <AuthInput
        label="Contact Number"
        placeholder="Enter your contact number"
        keyboardType="phone-pad"
        value={form.contact_number}
        onChangeText={(value) => handleChange("contact_number", value)}
      />

      <AuthInput
        label="Address"
        placeholder="Enter your delivery address"
        value={form.address}
        onChangeText={(value) => handleChange("address", value)}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <AuthButton
        title="Create Account"
        onPress={handleRegister}
        loading={loading}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F8EAF0",
    paddingHorizontal: 24,
    paddingTop: 65,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#7E3152",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#765D68",
    lineHeight: 21,
  },
  error: {
    color: "#D32F2F",
    fontSize: 13,
    marginTop: 8,
  },
});
