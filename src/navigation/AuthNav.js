import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../AuthStack/LoginScreen";

import WelcomeScreen from "../AuthStack/WelcomeScreen";
import TabNav from "./TabNav";
import MainNav from "./MainNav";
import CrearCuentaScreen from "../AuthStack/CrearCuentaScreen";


const Stack = createNativeStackNavigator();

const AuthNav = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="CrearCuenta" component={CrearCuentaScreen} />
    <Stack.Screen name="MainNav" component={MainNav} />
    </Stack.Navigator>
  );
};

export default AuthNav;