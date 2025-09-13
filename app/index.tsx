import GoalInput from "@/components/goals/GoalInput";
import GoalItem from "@/components/goals/GoalItem";
import { useState } from "react";
import { StyleSheet, Text, View, FlatList } from "react-native";

export default function HomeScreen() {
  const [courseGoals, setCourseGoals] = useState<string[]>([]);

  const addGoalHandler = (enteredGoalText: string) => {
    setCourseGoals((prevGoals) => [...prevGoals, enteredGoalText]);
  };

  const deleteGoalHandler = (id: string) => {
    setCourseGoals((prevGoals) => prevGoals.filter((goal) => goal !== id));
  };

  return (
    <View style={styles.appContainer}>
      <GoalInput addGoalHandler={addGoalHandler} />
      <Text>List of goals...</Text>
      <View style={styles.goalsContainer}>
        <FlatList
          alwaysBounceVertical={false}
          data={courseGoals}
          renderItem={({ item }) => (
            <GoalItem item={item} deleteGoalHandler={deleteGoalHandler} />
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
      {/* <ScrollView alwaysBounceVertical={false}>
            {courseGoals.map((goal, index) => ( 
              <Text style={styles.goalItem} key={index}>
                {goal}
              </Text>
              ))}
          </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    padding: 50,
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  goalsContainer: {
    flex: 10,
    gap: 10,
  },
});
