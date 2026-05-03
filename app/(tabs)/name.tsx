import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Name = () => {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.card}>
        <View style={styles.iconWrap}>
          <Ionicons name="add" size={36} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>Create Habit</Text>
        <Text style={styles.subtitle}>
          Add a new routine and keep your streak going.
        </Text>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>New habit</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#8770BB",
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 102,
  },
  card: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  iconWrap: {
    width: 84,
    height: 84,
    borderRadius: 28,
    backgroundColor: "#8F76C4",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  title: {
    color: "#3F3562",
    fontSize: 34,
    fontWeight: "800",
  },
  subtitle: {
    color: "#7E7898",
    fontSize: 18,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 24,
  },
  button: {
    marginTop: 22,
    paddingHorizontal: 24,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#FF4A67",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default Name;
