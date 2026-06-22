import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import ConnectionHub from './src/screens/ConnectionHub';
import ChildView from './src/screens/ChildView';
import TherapistDashboard from './src/screens/TherapistDashboard';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: true, tabBarLabelPosition: 'below-icon' }}>
          <Tab.Screen 
            name="Hub" 
            component={ConnectionHub} 
            options={{ title: 'Connection Hub', tabBarIcon: () => null }} 
          />
          <Tab.Screen 
            name="Child" 
            component={ChildView} 
            options={{ title: 'Gamified Play', tabBarIcon: () => null }} 
          />
          <Tab.Screen 
            name="Dashboard" 
            component={TherapistDashboard} 
            options={{ title: 'Therapist Stats', tabBarIcon: () => null }} 
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
