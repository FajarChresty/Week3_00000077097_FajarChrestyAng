import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, TextInput } from 'react-native';
import { useState } from 'react';
import Profile from "./components/Profile";
import Counter from "./components/Counter";

export default function App() {
  const [count, setCount] = useState(0);
  const [inputName, setInputName] = useState("");
  const [finalName, setFinalName] = useState("Anonymous");
  const [finalAge, setFinalAge] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handlePassValue = () => {
    if (inputName.trim() === "") {
      setFinalName("Anonymous");
    } else {
      setFinalName(inputName);
    }
    setFinalAge(count);
  };

  return (
    <View style={styles.container}>
      <Profile name={finalName} age={finalAge} />

      <Counter
        value={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onPassValue={handlePassValue}
      />

      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        value={inputName}
        onChangeText={setInputName}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginTop: 20,
    width: 220,
    borderRadius: 6,
    backgroundColor: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
