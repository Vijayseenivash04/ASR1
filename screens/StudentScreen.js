import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function StudentScreen({ navigation }) {

  const [name, setName] = useState('');
  const [regno, setRegno] = useState('');
  const [dept, setDept] = useState('');
  const [year, setYear] = useState('');
  const [reason, setReason] = useState('');

  const submitData = async () => {

    if (!name || !regno || !dept || !year || !reason) {
      Alert.alert("Please fill all fields");
      return;
    }

    const newEntry = { name, regno, dept, year, reason };

    const existing = await AsyncStorage.getItem('attendance');
    const data = existing ? JSON.parse(existing) : [];

    data.push(newEntry);

    await AsyncStorage.setItem('attendance', JSON.stringify(data));

    Alert.alert("Submitted Successfully!");

    // Clear fields
    setName('');
    setRegno('');
    setDept('');
    setYear('');
    setReason('');
  };

  return (
    <ScrollView style={styles.container}>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Register No"
        value={regno}
        onChangeText={setRegno}
        style={styles.input}
      />

      <TextInput
        placeholder="Department"
        value={dept}
        onChangeText={setDept}
        style={styles.input}
      />

      <TextInput
        placeholder="Year"
        value={year}
        onChangeText={setYear}
        style={styles.input}
      />

      <TextInput
        placeholder="Reason"
        value={reason}
        onChangeText={setReason}
        style={styles.input}
        multiline={true}   // ✅ Correct Boolean
      />

      <Button title="Submit" onPress={submitData} />
      <View style={{ height: 10 }} />
      <Button
        title="Staff Login"
        onPress={() => navigation.navigate("StaffLogin")}
      />

    </ScrollView>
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
