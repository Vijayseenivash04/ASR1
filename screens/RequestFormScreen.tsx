import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function RequestFormScreen({ route, navigation }: any) {
  const { type } = route.params || {};
  const today = new Date().toISOString().split("T")[0];

  const [reason, setReason] = useState("");
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState("");
  const [days, setDays] = useState(1);
  const [image, setImage] = useState<string | null>(null);

  // Auto calculate days
  useEffect(() => {
    if (!endDate || endDate === startDate) {
      setDays(1);
    } else {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diff =
        Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) +
        1;
      setDays(diff > 0 ? diff : 1);
    }
  }, [startDate, endDate]);

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!reason) {
      Alert.alert("Reason required");
      return;
    }

    if (type === "OD" && !image) {
      Alert.alert("Proof required for OD");
      return;
    }

    Alert.alert("Request Submitted");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>
          {type === "OD" ? "On-Duty Authorization" : "Leave Authorization"}
        </Text>

        {/* Reason */}
        <Text style={styles.label}>Formal Justification</Text>
        <TextInput
          style={styles.textarea}
          multiline
          numberOfLines={5}
          placeholder="Provide detailed justification..."
          value={reason}
          onChangeText={setReason}
        />

        {/* Dates */}
        <Text style={styles.label}>Start Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={startDate}
          onChangeText={setStartDate}
        />

        <Text style={styles.label}>End Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={endDate}
          onChangeText={setEndDate}
        />

        {/* Days */}
        <View style={styles.daysBox}>
          <Text style={styles.daysLabel}>Calculated Span</Text>
          <Text style={styles.daysValue}>{days} Days</Text>
        </View>

        {/* Image Upload */}
        <TouchableOpacity style={styles.uploadBox} onPress={pickImage}>
          <Text style={styles.uploadText}>
            {image ? "Change Evidence" : "Upload Official Evidence"}
          </Text>
        </TouchableOpacity>

        {image && (
          <Image source={{ uri: image }} style={styles.preview} />
        )}

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>Execute Submission</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 20,
    color: "#0f172a",
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 6,
    marginTop: 15,
    color: "#64748b",
  },
  textarea: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 15,
    elevation: 3,
    minHeight: 100,
  },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 15,
    padding: 12,
    elevation: 3,
  },
  daysBox: {
    backgroundColor: "#0f172a",
    padding: 20,
    borderRadius: 25,
    marginTop: 20,
    alignItems: "center",
  },
  daysLabel: {
    color: "#94a3b8",
    fontSize: 12,
  },
  daysValue: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
  uploadBox: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
    alignItems: "center",
    elevation: 3,
  },
  uploadText: {
    fontWeight: "bold",
    color: "#4f46e5",
  },
  preview: {
    width: "100%",
    height: 180,
    borderRadius: 20,
    marginTop: 15,
  },
  submitButton: {
    backgroundColor: "#4f46e5",
    padding: 18,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 25,
  },
  submitText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
