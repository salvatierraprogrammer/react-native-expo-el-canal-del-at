import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

import TabNav from './TabNav';
import Zonas from '../screens/Zonas';
import PacientesDetail from '../components/PacientesDetail';
import PerfilesList from '../components/PerfilesList';
import PerfilesDetails from '../components/PerfilesDetails';
import MisPublicaciones from '../screens/MisPublicaciones';
import EditarPerfilLaboral from '../screens/EditarPerfilLaboral';
import LoginScreen from '../AuthStack/LoginScreen';
import PlanesScreen from '../screens/PlanesScreen';
import DetalleNovedad from '../components/DetalleNovedad';
import PostulacionesRecibidas from '../screens/PostulacionesRecibidas';
import CrearPerfilLaboral from '../screens/CrearPerfilLaboral';

const Stack = createNativeStackNavigator();

const RootNavigation = ({ navigation }) => {
  return (
    <Stack.Navigator
      initialRouteName="Main"
  
    >
      {/* 🔹 PANTALLA PRINCIPAL (TABS) */}
      <Stack.Screen
        name="Main"
        component={TabNav}
        options={({ navigation }) => ({
          title: '',

          // ☰ Hamburguesa IZQUIERDA
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginLeft: 15 }}
            >
              <MaterialCommunityIcons name="menu" size={28}  />
            </TouchableOpacity>
          ),

          // 🔔 Campana DERECHA
          headerRight: () => (
            <TouchableOpacity style={{ marginRight: 15 }}>
              <Ionicons
                name="notifications-outline"
                size={24}
                
              />
            </TouchableOpacity>
          ),
        })}
      />

      {/* 🔹 SCREENS SECUNDARIOS */}
      <Stack.Screen name="zona" component={Zonas} />
      <Stack.Screen
        name="pacienteDetails"
        component={PacientesDetail}
        options={{ title: 'Detalles del Paciente' }}
      />
      <Stack.Screen name="perfilesList" component={PerfilesList} />
      <Stack.Screen name="perfilesDetails" component={PerfilesDetails} />

      <Stack.Screen
        name="MisPublicaciones"
        component={MisPublicaciones}
        options={{ title: 'Mis publicaciones' }}
      />

      <Stack.Screen
        name="EditarPerfilLaboral"
        component={EditarPerfilLaboral}
        options={{ title: 'Editar Perfil Laboral' }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        
      />
    <Stack.Screen
      name="Planes"
      component={PlanesScreen}
      options={{
        title: 'Planes',
        headerShadowVisible: false, // 🔹 quita la línea / borde inferior
        headerBackTitleVisible: false, // 🔹 oculta texto "Back"
        headerTintColor: '#091c70ff', // 🔹 color visible de la flecha
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    />
    <Stack.Screen
        name="DetalleNovedad"
        component={DetalleNovedad}
        
      />
      <Stack.Screen
        name="CrearPerfilLaboral"
        component={CrearPerfilLaboral}
        
      />
     <Stack.Screen
        name="PostulacionesRecibidas"
        component={PostulacionesRecibidas}
        
      />

    </Stack.Navigator>
  );
};

export default RootNavigation;

