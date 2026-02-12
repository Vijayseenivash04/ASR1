import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import StudentScreen from './screens/StudentScreen';
import StaffLoginScreen from './screens/StaffLoginScreen';
import StaffDashboard from './screens/StaffDashboard';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Student" component={StudentScreen} />
        <Stack.Screen name="StaffLogin" component={StaffLoginScreen} />
        <Stack.Screen name="StaffDashboard" component={StaffDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
