import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function DashboardScreen({ route, navigation }: any) {
  const { regNo, role } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header Card */}
        <View style={styles.card}>
          {/* Dark Banner */}
          <View style={styles.banner}>
            <Text style={styles.bannerText}>DIGITAL IDENTITY PASSPORT</Text>
          </View>

          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar} />
          </View>

          {/* Name + Reg */}
          <Text style={styles.name}>STUDENT USER</Text>
          <Text style={styles.reg}>TOKEN ID: {regNo}</Text>

          {/* Info Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Department</Text>
              <Text style={styles.infoValue}>CSE</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Classification</Text>
              <Text style={styles.infoValue}>III Year • A</Text>
            </View>
          </View>
        </View>

        {/* Operations */}
        <Text style={styles.sectionTitle}>ACADEMIC OPERATIONS</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.opButton}
            onPress={() => navigation.navigate("RequestForm", { type: "OD" })}
          >
            <Text style={styles.opTitle}>OD Request</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.opButton}
            onPress={() => navigation.navigate("RequestForm", { type: "LEAVE" })}
          >
            <Text style={styles.opTitle}>Leave Form</Text>
          </TouchableOpacity>
        </View>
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
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 30,
    overflow: "hidden",
    elevation: 8,
    marginBottom: 30,
  },
  banner: {
    backgroundColor: "#0f172a",
    paddingVertical: 25,
    alignItems: "center",
  },
  bannerText: {
    color: "#cbd5e1",
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 3,
  },
  avatarContainer: {
    alignItems: "center",
    marginTop: -40,
  },
  avatar: {
    width: 100,
    height: 100,
    backgroundColor: "#e2e8f0",
    borderRadius: 50,
    borderWidth: 6,
    borderColor: "#ffffff",
  },
  name: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 15,
    color: "#0f172a",
  },
  reg: {
    textAlign: "center",
    fontSize: 12,
    fontWeight: "bold",
    color: "#4f46e5",
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 20,
  },
  infoBox: {
    flex: 1,
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#94a3b8",
    marginBottom: 5,
    letterSpacing: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#0f172a",
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 3,
    marginBottom: 15,
    color: "#94a3b8",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 15,
  },
  opButton: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 25,
    borderRadius: 25,
    elevation: 5,
    alignItems: "center",
  },
  opTitle: {
    fontWeight: "900",
    color: "#0f172a",
  },
});
