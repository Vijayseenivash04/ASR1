import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';

export default function StaffLoginScreen({ navigation }) {

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  // ✅ Only these 2 staff accounts allowed
  const allowedStaff = [
    {
      userId: "vijay583224104119",
      password: "vijay123"
    },
    {
      userId: "san",
      password: "123"
    }
  ];

  const login = () => {

    const trimmedUser = userId.trim().toLowerCase();
    const trimmedPass = password.trim();

    const validUser = allowedStaff.find(
      staff => staff.userId === trimmedUser && staff.password === trimmedPass
    );

    if (validUser) {
      navigation.navigate("StaffDashboard");
    } else {
      Alert.alert("Access Denied", "Invalid User ID or Password");
    }
  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Enter User ID"
        value={userId}
        onChangeText={setUserId}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry={true}
      />

      <Button title="Login" onPress={login} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#f0f0f0'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  }
});

