import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
  Text
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function StudentScreen({ navigation }) {

  const [name, setName] = useState('');
  const [regno, setRegno] = useState('');
  const [dept, setDept] = useState('');
  const [year, setYear] = useState('');
  const [reason, setReason] = useState('');

  const submitData = async () => {
    try {

      // ✅ Register Number: must start with 583224 and be 12 digits
      if (!/^583224\d{6}$/.test(regno)) {
        Alert.alert(
          "Error",
          "Register Number must start with 583224 and be exactly 12 digits."
        );
        return;
      }

      // ✅ Name letters only
      if (!/^[A-Za-z\s]+$/.test(name)) {
        Alert.alert("Error", "Name must contain letters only");
        return;
      }

      // ✅ Department letters only
      if (!/^[A-Za-z\s]+$/.test(dept)) {
        Alert.alert("Error", "Department must contain letters only");
        return;
      }

      // ✅ Year allows letters and numbers
      if (!/^[A-Za-z0-9\s]+$/.test(year)) {
        Alert.alert("Error", "Year can contain letters and numbers only");
        return;
      }

      // ✅ Reason more than 50 characters
      if (!reason || reason.trim().length <= 50) {
        Alert.alert("Error", "Reason must be more than 50 characters");
        return;
      }

      const today = new Date().toISOString().split('T')[0];

      const newEntry = {
        name,
        regno,
        dept,
        year,
        reason,
        date: today
      };

      const existing = await AsyncStorage.getItem('attendance');
      const data = existing ? JSON.parse(existing) : [];

      const alreadySubmitted = data.find(
        item => item.regno === regno && item.date === today
      );

      if (alreadySubmitted) {
        Alert.alert("Already Submitted", "Attendance already submitted today.");
        return;
      }

      data.push(newEntry);
      await AsyncStorage.setItem('attendance', JSON.stringify(data));

      Alert.alert("Success", "Attendance Submitted Successfully!");

      setName('');
      setRegno('');
      setDept('');
      setYear('');
      setReason('');

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Student Attendance Form</Text>

      {/* Register Number */}
      <TextInput
        placeholder="Register No "
        value={regno}
        onChangeText={(text) => {
          const numericText = text.replace(/[^0-9]/g, '');
          if (numericText.length <= 12) {
            setRegno(numericText);
          }
        }}
        style={styles.input}
        keyboardType="numeric"
        maxLength={12}
      />

      {/* Name */}
      <TextInput
        placeholder="Name "
        value={name}
        onChangeText={(text) => {
          const lettersOnly = text.replace(/[^A-Za-z\s]/g, '');
          setName(lettersOnly);
        }}
        style={styles.input}
      />

      {/* Department */}
      <TextInput
        placeholder="Department "
        value={dept}
        onChangeText={(text) => {
          const lettersOnly = text.replace(/[^A-Za-z\s]/g, '');
          setDept(lettersOnly);
        }}
        style={styles.input}
      />

      {/* Year (Letters + Numbers) */}
      <TextInput
        placeholder="Year "
        value={year}
        onChangeText={(text) => {
          const validText = text.replace(/[^A-Za-z0-9\s]/g, '');
          setYear(validText);
        }}
        style={styles.input}
      />

      {/* Reason */}
      <TextInput
        placeholder="Reason (More than 50 characters)"
        value={reason}
        onChangeText={setReason}
        style={[styles.input, { height: 120 }]}
        multiline
      />

      <Button title="Submit" onPress={submitData} />

      <View style={{ height: 15 }} />

      <Button
        title="Staff Login"
        onPress={() => navigation.navigate("StaffLogin")}
      />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  }
});



