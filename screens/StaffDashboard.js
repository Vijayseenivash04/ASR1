import React, { useEffect, useState } from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export default function StaffDashboard() {

  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await AsyncStorage.getItem('attendance');
    if (stored) {
      setData(JSON.parse(stored));
    }
  };

  const generatePDF = async () => {

    let html = `
      <h1>Attendance Records</h1>
      <table border="1" style="width:100%; border-collapse: collapse;">
      <tr>
        <th>Name</th>
        <th>Reg No</th>
        <th>Dept</th>
        <th>Year</th>
        <th>Reason</th>
      </tr>
    `;

    data.forEach(item => {
      html += `
        <tr>
          <td>${item.name}</td>
          <td>${item.regno}</td>
          <td>${item.dept}</td>
          <td>${item.year}</td>
          <td>${item.reason}</td>
        </tr>
      `;
    });

    html += `</table>`;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <ScrollView style={styles.container}>

      {data.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text>Name: {item.name}</Text>
          <Text>Reg No: {item.regno}</Text>
          <Text>Dept: {item.dept}</Text>
          <Text>Year: {item.year}</Text>
          <Text>Reason: {item.reason}</Text>
        </View>
      ))}

      <Button title="Print as PDF" onPress={generatePDF} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  card: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5
  }
});
