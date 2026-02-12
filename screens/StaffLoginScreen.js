import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';

export default function StaffLoginScreen({ navigation }) {

  const [email, setEmail] = useState('');

  // ✅ Only these two emails allowed
  const allowedStaff = [
    "vijayseenivashb583224104119@nprcolleges.org",
    "santhoshm583224104096@nprcolleges.org"
  ];

  const login = () => {
    if (allowedStaff.includes(email.trim().toLowerCase())) {
      navigation.navigate("StaffDashboard");
    } else {
      Alert.alert("Access Denied", "You are not authorized staff");
    }
  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Enter Staff Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />

      <Button title="Login" onPress={login} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  }
});
