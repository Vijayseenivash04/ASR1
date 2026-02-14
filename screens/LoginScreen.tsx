import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";

export default function LoginScreen({ navigation, route }: any) {
  const role = route?.params?.role || "student";

  const [regNo, setRegNo] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!regNo || !password) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate("Dashboard", { regNo, role });
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          {role === "student" ? "Identity Verification" : "Officer Access"}
        </Text>

        <TextInput
          placeholder={role === "student" ? "Registration No" : "Staff ID"}
          style={styles.input}
          value={regNo}
          onChangeText={setRegNo}
          autoCapitalize="characters"
        />

        <TextInput
          placeholder="Access Key"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Decrypt & Enter</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 30,
    borderRadius: 30,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 20,
    textAlign: "center",
    color: "#0f172a",
  },
  input: {
    backgroundColor: "#f1f5f9",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  backBtn: {
    marginTop: 15,
    alignItems: "center",
  },
  backText: {
    color: "#64748b",
    fontWeight: "bold",
  },
});
