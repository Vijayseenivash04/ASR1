import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Screens
import LandingScreen from "./screens/LandingScreen";
import LoginScreen from "./screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";
import RequestFormScreen from "./screens/RequestFormScreen";

export type RootStackParamList = {
  Landing: undefined;
  Login: { role: "student" | "staff" };
  Dashboard: { regNo: string; role: string };
  RequestForm: { type: "OD" | "LEAVE" };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen
          name="Landing"
          component={LandingScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
        />

        <Stack.Screen
          name="RequestForm"
          component={RequestFormScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
