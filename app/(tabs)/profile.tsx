import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.card}>
        <Text style={styles.title}>Insights</Text>

        <View style={styles.metricRow}>
          <View style={styles.metricCard}>
            <Ionicons name="flame" size={26} color="#FF8A4A" />
            <Text style={styles.metricValue}>12</Text>
            <Text style={styles.metricLabel}>Day streak</Text>
          </View>

          <View style={styles.metricCard}>
            <Ionicons name="checkmark-done" size={26} color="#6C4AB1" />
            <Text style={styles.metricValue}>18</Text>
            <Text style={styles.metricLabel}>Done this week</Text>
          </View>
        </View>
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
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  title: {
    color: "#3F3562",
    fontSize: 40,
    fontWeight: "800",
    marginBottom: 16,
  },
  metricRow: {
    flexDirection: "row",
    gap: 12,
  },
  metricCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: "#F3EEFA",
    alignItems: "center",
    paddingVertical: 20,
  },
  metricValue: {
    color: "#3F3562",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 6,
  },
  metricLabel: {
    color: "#716C89",
    fontSize: 14,
    marginTop: 4,
    fontWeight: "600",
  },
});

export default Profile;
