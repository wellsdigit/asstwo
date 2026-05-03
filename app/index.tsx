import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const introImage = require("@/assets/images/intro.jpeg");

const Index = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.card}>
        <Image
          source={introImage}
          style={styles.introImage}
          resizeMode="cover"
        />

        <Text style={styles.title}>Habitat</Text>
        <Text style={styles.subtitle}>Build habits and routines</Text>
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.ctaButton,
          pressed && styles.ctaButtonPressed,
        ]}
        onPress={() => router.push("/(tabs)")}
      >
        <Text style={styles.ctaText}>Get started</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  card: {
    width: "100%",
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 14,
    paddingBottom: 16,
  },
  introImage: {
    width: "100%",
    height: 340,
    marginTop: 250,
  },
  title: {
    fontSize: 38,
    lineHeight: 56,
    color: "#4c3690",
    textAlign: "center",
    fontWeight: "800",
    marginTop: "auto",
    marginBottom: 5,
    letterSpacing: 0.2,
  },
  subtitle: {
    fontSize: 18,
    color: "#524A73",
    textAlign: "center",
    marginBottom: 24,
  },
  ctaButton: {
    marginTop: "auto",
    height: 56, 
    width: "100%",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF4A67",
  },
  ctaButtonPressed: {
    opacity: 0.88,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default Index;
