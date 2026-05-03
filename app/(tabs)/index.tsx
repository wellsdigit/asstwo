import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type HabitItem = {
  id: string;
  title: string;
  done: boolean;
};

const starterHabits: HabitItem[] = [
  { id: "1", title: "Read 10 pages of a book", done: true },
  { id: "2", title: "Meditated for 5 minutes", done: true },
  { id: "3", title: "Had fruit for breakfast", done: false },
  { id: "4", title: "Had a healthy lunch", done: false },
  { id: "5", title: "Went for a run", done: false },
  { id: "6", title: "Went to bed before 10PM", done: false },
];

const Index = () => {
  const [habits, setHabits] = React.useState(starterHabits);

  const toggleHabit = React.useCallback((id: string) => {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id ? { ...habit, done: !habit.done } : habit,
      ),
    );
  }, []);

  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.dateLabel}>Monday, August 2</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.heading}>Today, I have:</Text>

          <View style={styles.habitsList}>
            {habits.map((habit) => (
              <View key={habit.id} style={styles.habitRow}>
                <Text style={styles.habitText}>{habit.title}</Text>

                <Pressable
                  onPress={() => toggleHabit(habit.id)}
                  hitSlop={6}
                  style={[styles.checkbox, habit.done && styles.checkboxDone]}
                >
                  {habit.done ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : null}
                </Pressable>
              </View>
            ))}
          </View>

          <View style={styles.addTaskRow}>
            <Text style={styles.addTaskText}>Add new task</Text>
            <View style={styles.addTaskButton}>
              <Ionicons name="add" size={12} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#5C3D96",
  },
  card: {
    flex: 1,
    backgroundColor: "#5C3D96",
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#5C3D96",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 18,
    paddingBottom: 24,
  },
  dateLabel: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 34,
    flex: 1,
    marginRight: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#7E63BA",
    borderWidth: 2,
    borderColor: "#9A84CF",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    padding: 28,
    backgroundColor: "#fff",
    borderRadius: 22,
  },
  heading: {
    fontSize: 44,
    lineHeight: 52,
    color: "#3F3562",
    fontWeight: "700",
    marginBottom: 16,
  },
  habitsList: {
    gap: 14,
  },
  habitRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 14,
  },
  habitText: {
    flex: 1,
    color: "#4E4D69",
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "500",
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 7,
    backgroundColor: "#DCD0EF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: "#B7A0DD",
  },
  addTaskRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
  },
  addTaskText: {
    color: "#B39DDB",
    fontSize: 22,
    fontWeight: "600",
  },
  addTaskButton: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: "#B7A0DD",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Index;
