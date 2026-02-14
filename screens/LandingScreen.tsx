import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

export default function LandingScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Logo Section */}
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          PS<Text style={styles.dot}>.</Text>
        </Text>
        <Text style={styles.subtitle}>
          INTELLIGENCE-DRIVEN STUDENT GOVERNANCE
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.studentBtn}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Login", { role: "student" })}
        >
          <Text style={styles.btnTitle}>Student Portal</Text>
          <Text style={styles.btnSub}>Request Management</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.staffBtn}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Login", { role: "staff" })}
        >
          <Text style={styles.btnTitleWhite}>Academic Admin</Text>
          <Text style={styles.btnSubWhite}>Officer Dashboard</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>End-to-End Encrypted Session</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 40,
  },
  logo: {
    fontSize: 72,
    fontWeight: "900",
    color: "#0f172a",
    letterSpacing: -2,
  },
  dot: {
    color: "#4f46e5",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 3,
    textAlign: "center",
    color: "#64748b",
  },
  buttonContainer: {
    gap: 20,
  },
  studentBtn: {
    backgroundColor: "#ffffff",
    paddingVertical: 28,
    borderRadius: 30,
    paddingHorizontal: 20,
    elevation: 8,
  },
  staffBtn: {
    backgroundColor: "#0f172a",
    paddingVertical: 28,
    borderRadius: 30,
    paddingHorizontal: 20,
    elevation: 8,
  },
  btnTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#0f172a",
  },
  btnSub: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#64748b",
    marginTop: 4,
  },
  btnTitleWhite: {
    fontSize: 22,
    fontWeight: "900",
    color: "#ffffff",
  },
  btnSubWhite: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#cbd5e1",
    marginTop: 4,
  },
  footer: {
    textAlign: "center",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#94a3b8",
  },
});
