
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

import { useRouter } from "expo-router";

export default function Landing() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        {/* Branding */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>Foodie.</Text>
          <Text style={styles.logoDot}>●</Text>
        </View>

        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000",
            }}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        {/* Welcome Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            Delicious food,{"\n"}
            delivered to you.
          </Text>

          <Text style={styles.description}>
            Discover your favourite meals, explore our menu
            and enjoy delicious food delivered straight
            to your doorstep.
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push("/register")}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>
              Get Started
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.push("/login")}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>
              I already have an account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F5",
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 25,
    paddingBottom: 25,
    justifyContent: "space-between",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#472D2D",
    letterSpacing: -1,
  },
  logoDot: {
    color: "#D96C55",
    fontSize: 13,
    marginLeft: 3,
    marginTop: 10,
  },
  imageContainer: {
    height: 300,
    width: "100%",
    borderRadius: 28,
    overflow: "hidden",
    backgroundColor: "#F2DFD6",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  textContainer: {
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#472D2D",
    textAlign: "center",
    lineHeight: 42,
    marginBottom: 15,
  },
  description: {
    fontSize: 15,
    color: "#88736D",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 5,
  },
  buttonContainer: {
    gap: 14,
  },
  primaryButton: {
    height: 56,
    backgroundColor: "#D96C55",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    height: 54,
    borderWidth: 1.5,
    borderColor: "#D96C55",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#D96C55",
    fontSize: 15,
    fontWeight: "700",
  },
});
