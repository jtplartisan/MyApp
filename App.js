import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider } from './src/context/AuthContext';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import BikeListScreen from './src/screens/BikeListScreen';
import BikeDetailsScreen from './src/screens/BikeDetailsScreen';
import BookingsScreen from './src/screens/BookingsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import MyBookingScreen from './src/screens/MyBookingScreen';

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Bikes" component={BikeListScreen} />
          <Stack.Screen name="Details" component={BikeDetailsScreen} />
          <Stack.Screen name="Bookings" component={BookingsScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
           <Stack.Screen name="MyBooking" component={MyBookingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
