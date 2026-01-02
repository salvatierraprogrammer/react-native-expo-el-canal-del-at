import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import HomeScreen from '../screens/HomeScreen';
import Cursos from '../screens/Cursos';
import Perfiles from '../screens/Perfiles';
import { NavigationContainer } from '@react-navigation/native'; // Importa NavigationContainer
import NovedadesScreen from '../screens/NovedadesScreen';
import { StyleSheet } from 'react-native';

const Tab = createMaterialTopTabNavigator();

const TabNav = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { backgroundColor: '#fff' },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#666',
        tabBarLabelStyle: { fontSize: 16, fontWeight: 'bold' },
        tabBarIndicatorStyle: { backgroundColor: '#000' },
        headerShown: false,
      }}
    >
        <Tab.Screen
        name="Novedades"
        component={NovedadesScreen}
        options={{
          title: 'Canal',
        }}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Inicio',
        }}
      />
       <Tab.Screen
        name="Perfiles"
        component={Perfiles}
        options={{
          title: 'AT',
        }}
      />
     
      <Tab.Screen
        name="Cursos"
        component={Cursos}
        options={{
          title: 'Cursos',
        }}
      />
     
    </Tab.Navigator>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  item: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    padding: 12, // un poco menos de padding
    marginBottom: 10,
  },
  titulo: {
    fontSize: 14, // antes 16
    fontWeight: 'bold',
    marginBottom: 4,
  },
  descripcion: {
    fontSize: 12, // antes 14
    color: '#555',
  },
});


export default TabNav;