import { useState } from "react";
import {
  Button,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

function GoalInput({
  addGoalHandler,
  isModalVisible,
  closeModal,
}: {
  addGoalHandler: (enteredGoalText: string) => void;
  isModalVisible: boolean;
  closeModal: () => void;
}) {
  const [enteredGoalText, setEnteredGoalText] = useState<string>("");

  const goalInputHandler = (enteredGoalText: string) => {
    setEnteredGoalText(enteredGoalText);
  };
  const addGoal = () => {
    addGoalHandler(enteredGoalText);
    setEnteredGoalText("");
  };
  const cancelGoal = () => {
    closeModal();
  };
  console.log("goal.png");
  return (
    <Modal visible={isModalVisible} animationType="fade">
      <View style={styles.inputContainer}>
        <Image
          // source={{
          //   uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==",
          // }}
          // source={{
          //   uri: 'https://reactnative.dev/img/tiny_logo.png',
          // }}
          source={require("../../assets/images/goal.png")}
          style={styles.image}
        />
        <TextInput
          style={styles.textInput}
          placeholder="Your Course Goal!"
          onChangeText={goalInputHandler}
          value={enteredGoalText}
        />
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button color="#5e0acc" title="Submit" onPress={addGoal} />
          </View>
          <View style={styles.button}>
            <Button color="#f31282" title="Cancel" onPress={cancelGoal} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 24,
    backgroundColor: "#311b6b",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor: "#e4d0ff",
    color: "#120438",
    width: "90%",
    padding: 8,
    borderRadius: 6,
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 16,
  },
  button: {
    width: "43%",
    marginHorizontal: 8,
    backgroundColor: "#e4d0ff",
    borderRadius: 6,
  },
  image: {
    width: 100,
    height: 100,
    margin: 20,
  },
});

export default GoalInput;
