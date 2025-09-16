import GoalInput from "@/components/goals/GoalInput";
import GoalItem from "@/components/goals/GoalItem";
import { useState } from "react";
import { StyleSheet, View, FlatList, Button } from "react-native";
import { StatusBar } from "expo-status-bar";
export default function HomeScreen() {
  const [courseGoals, setCourseGoals] = useState<string[]>([]);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const addGoalHandler = (enteredGoalText: string) => {
    setCourseGoals((prevGoals) => [...prevGoals, enteredGoalText]);
    setIsModalVisible(false);
  };

  const deleteGoalHandler = (id: string) => {
    setCourseGoals((prevGoals) => prevGoals.filter((goal) => goal !== id));
  };
  const handleModalVisible = () => {
    setIsModalVisible(true);
  };
  const closeModalHandler = () => {
    setIsModalVisible(false);
  };
  return (
    <>
      <StatusBar style="light" />
    <View style={styles.appContainer}>
      <View style={styles.buttonContainer}>
        <Button
          color="#fff"
          title="Add New Goal"
          onPress={handleModalVisible}
        />
      </View>
      <GoalInput
        addGoalHandler={addGoalHandler}
        isModalVisible={isModalVisible}
        closeModal={closeModalHandler}
      />

      <View style={styles.goalsContainer}>
        <FlatList
          alwaysBounceVertical={false}
          data={courseGoals}
          renderItem={({ item, index }) => (
            <GoalItem
              item={item}
              deleteGoalHandler={deleteGoalHandler}
              index={index}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
        />
      </View>
    </View></>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: "#1e085a",
  },

  goalsContainer: {
    flex: 10,
    gap: 10,
  },
  buttonContainer: {
    marginVertical: 20,
    borderRadius: 6,
    padding: 4,
    width: "50%",
    marginHorizontal: "auto",
    borderWidth: 1,
    borderColor: "#fff",
  },
});
