import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ScreenTimeScreen from './screens/ScreenTimeScreen';
import Statistics from './screens/Statistics';
import Tips from './screens/Tips';
import CarbonEquivalentsScreen from './screens/CarbonEquivalents';


const Drawer = createDrawerNavigator();

export default function Index() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Dashboard" component={ScreenTimeScreen} />
      <Drawer.Screen name="Screen Time Statistics" component={Statistics} />
      <Drawer.Screen name="Tips" component={Tips} />
      <Drawer.Screen name="Emissions Impacts" component={CarbonEquivalentsScreen} />
    </Drawer.Navigator>
  );
}
