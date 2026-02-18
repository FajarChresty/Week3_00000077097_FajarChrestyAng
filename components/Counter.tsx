import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

interface CounterProps {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onPassValue: () => void;
}

const Counter: React.FC<CounterProps> = ({
  value,
  onIncrement,
  onDecrement,
  onPassValue,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{value}</Text>

      <TouchableOpacity style={styles.button} onPress={onIncrement}>
        <Text style={styles.buttonText}>INCREMENT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={onDecrement}>
        <Text style={styles.buttonText}>DECREMENT</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={onPassValue}>
        <Text style={styles.buttonText}>PASS VALUE</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Counter;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 20,
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  button: {
    width: 170,
    backgroundColor: "#3498db",
    paddingVertical: 12,
    borderRadius: 6,   
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
