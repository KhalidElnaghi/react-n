import { StyleSheet, Text, Pressable, View } from "react-native";

function GoalItem({
  item,
  deleteGoalHandler,
  index,
}: {
  item: string;
  deleteGoalHandler: (id: string) => void;
  index: number;
}) {
  return (
    <View style={styles.goalItem}>
      <Pressable
        android_ripple={{ color: "#210644" }}
        onPress={deleteGoalHandler.bind(null, item)}
        style={({ pressed }) => pressed && styles.pressedItem}
      >
        <Text style={styles.goalText}>
          {index + 1}. {item}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 6,
    color: "#ffffff",
    borderWidth: 1,
    borderColor: "#fff",
  },
  goalText: {
    color: "#ffffff",
    padding: 8,
  },
  pressedItem: {
    opacity: 0.7,
  },
});
export default GoalItem;
