import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";

type TabIconProps = {
  routeName: string;
  color: string;
  focused: boolean;
};

const TabIcon = ({ routeName, color, focused }: TabIconProps) => {
  if (routeName === "name") {
    return (
      <View
        style={[
          styles.addIconContainer,
          focused && styles.addIconContainerFocused,
        ]}
      >
        <Ionicons name="add" size={20} color={focused ? "#FFFFFF" : color} />
      </View>
    );
  }

  if (routeName === "profile") {
    return (
      <Ionicons
        name={focused ? "stats-chart" : "stats-chart-outline"}
        size={22}
        color={color}
      />
    );
  }

  return (
    <Ionicons
      name={focused ? "home" : "home-outline"}
      size={22}
      color={color}
    />
  );
};

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#6548A4",
        tabBarInactiveTintColor: "#AFA0CF",
        sceneStyle: styles.scene,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarBackground: () => <View style={styles.tabBarBackground} />,
        tabBarIcon: ({ color, focused }) => (
          <TabIcon routeName={route.name} color={color} focused={focused} />
        ),
      })}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="name" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
};

const styles = StyleSheet.create({
  scene: {
    backgroundColor: "#8770BB",
  },
  tabBar: {
    borderTopWidth: 0,
    position: "absolute",
    left: 28,
    right: 28,
    bottom: 24,
    height: 64,
    backgroundColor: "transparent",
    elevation: 0,
  },
  tabBarBackground: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    shadowColor: "#36215F",
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 5,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  addIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#ECE5F8",
    alignItems: "center",
    justifyContent: "center",
  },
  addIconContainerFocused: {
    backgroundColor: "#8F76C4",
  },
});

export default TabLayout;
