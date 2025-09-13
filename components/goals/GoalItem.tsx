import { StyleSheet, Text, Pressable, View } from "react-native";

function GoalItem({
  item,
  deleteGoalHandler,
}: {
  item: string;
  deleteGoalHandler: (id: string) => void;
}) {
  return (
    <View style={styles.goalItemContainer}>
      <Text style={styles.goalItem}>{item}</Text>
      <Pressable onPress={deleteGoalHandler.bind(null, item)}>
        <Text style={styles.pressedItem}>🗑️</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  goalItemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
    borderWidth: 1,
    borderRadius: 6,
    marginVertical: 8,
    marginHorizontal: 8,
    backgroundColor: "#5e0acc",
  },
  goalItem: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    color: "#ffffff",
  },
  pressedItem: {
    color: "#ffffff",
    opacity: 0.7,
  },
});
export default GoalItem;
