import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';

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

  // ✅ Excel Export
  const exportToExcel = async () => {

    if (data.length === 0) {
      Alert.alert("No Data", "No attendance records available.");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance");

    const base64 = XLSX.write(workbook, {
      type: "base64",
      bookType: "xlsx"
    });

    const fileUri = FileSystem.documentDirectory + "Attendance.xlsx";

    await FileSystem.writeAsStringAsync(fileUri, base64, {
      encoding: FileSystem.EncodingType.Base64
    });

    await Sharing.shareAsync(fileUri);
  };

  // ✅ PDF Export
  const exportToPDF = async () => {

    if (data.length === 0) {
      Alert.alert("No Data", "No attendance records available.");
      return;
    }

    let html = `
      <h2>Attendance Records</h2>
      <table border="1" style="width:100%; border-collapse: collapse;">
      <tr>
        <th>Name</th>
        <th>Reg No</th>
        <th>Dept</th>
        <th>Year</th>
        <th>Reason</th>
        <th>Date</th>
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
          <td>${item.date}</td>
        </tr>
      `;
    });

    html += `</table>`;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  return (
    <View style={{ flex: 1 }}>

      {/* 🔹 Top Header with Export Buttons */}
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Attendance Dashboard</Text>

        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity style={styles.exportBtn} onPress={exportToExcel}>
            <Text style={styles.btnText}>Export as Excel Sheet</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.exportBtn} onPress={exportToPDF}>
            <Text style={styles.btnText}>Export as PDF</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 🔹 Excel Style Table */}
      <ScrollView horizontal>
        <View>
          
          <View style={[styles.row, styles.header]}>
            <Text style={styles.cell}>Name</Text>
            <Text style={styles.cell}>Reg No</Text>
            <Text style={styles.cell}>Dept</Text>
            <Text style={styles.cell}>Year</Text>
            <Text style={styles.cell}>Reason</Text>
            <Text style={styles.cell}>Date</Text>
          </View>

          <ScrollView>
            {data.map((item, index) => (
              <View key={index} style={styles.row}>
                <Text style={styles.cell}>{item.name}</Text>
                <Text style={styles.cell}>{item.regno}</Text>
                <Text style={styles.cell}>{item.dept}</Text>
                <Text style={styles.cell}>{item.year}</Text>
                <Text style={styles.cell}>{item.reason}</Text>
                <Text style={styles.cell}>{item.date}</Text>
              </View>
            ))}
          </ScrollView>

        </View>
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  exportBtn: {
    backgroundColor: '#2E86C1',
    padding: 8,
    marginLeft: 8,
    borderRadius: 5
  },
  btnText: {
    color: 'white',
    fontSize: 12
  },
  row: {
    flexDirection: 'row'
  },
  header: {
    backgroundColor: '#D6EAF8'
  },
  cell: {
    borderWidth: 1,
    padding: 8,
    minWidth: 120
  }
});
