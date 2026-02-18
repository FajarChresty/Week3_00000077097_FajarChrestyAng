import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ProfileProps {
  name: string;
  age: number;
}

const Profile: React.FC<ProfileProps> = ({ name, age }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Halo nama ku, <Text style={styles.bold}>{name}</Text>!
      </Text>
      <Text style={styles.text}>
        Umur ku, {age} tahun
      </Text>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 3, 
  },
  text: {
    fontSize: 16,
    marginVertical: 1, 
  },
  bold: {
    fontWeight: "bold",
  },
});