import React, { useCallback, useState } from 'react';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc } from 'firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';

import RootNavigation from './RootNavigation';
import ProfileScreen from '../screens/ProfileScreen';
import MiPerfilLaboralScreen from '../screens/MiPerfilLaboralScreen';
import Reclutador from '../screens/Reclutador';
import ModalCloseSesion from '../components/ModalCloseSesion';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { db } from '../firebaseConfg/firebase';
import MisPostulacionesScreen from '../screens/MisPostulacionesScreen';
import PostulacionesRecibida from '../screens/PostulacionesRecibidas';
import logo from '../../assets/logo.png';
// ---------------------
// Drawer Item
// ---------------------
const DrawerItem = ({ icon, text, onPress }) => (
  <TouchableOpacity style={styles.drawerItem} onPress={onPress}>
    <Ionicons name={icon} size={24} color="#181616ff" />
    <Text style={styles.drawerItemText}>{text}</Text>
  </TouchableOpacity>
);
const defaultHeaderOptions = {
  headerShown: true,
  headerStyle: {
    backgroundColor: '#fff',
  },
  headerTintColor: '#000', // ← hamburguesa negra
  headerTitleStyle: {
    fontWeight: '700',
  },
};

// ---------------------
// Custom Drawer
// ---------------------
const CustomDrawerContent = ({ navigation }) => {
  const [role, setRole] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let mounted = true;

      const loadUserRole = async () => {
        try {
          const userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);

          if (!userId) {
            mounted && setRole('guest');
            return;
          }

          const userSnap = await getDoc(doc(db, 'usuarios', userId));

          mounted && setRole(userSnap.exists() ? userSnap.data().userRol || 'guest' : 'guest');
        } catch (e) {
          console.log('❌ ERROR ROL:', e);
          mounted && setRole('guest');
        }
      };

      loadUserRole();
      return () => (mounted = false);
    }, [])
  );

  const goToLogin = async () => {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.SESSION,
      STORAGE_KEYS.USER_ROLE,
      STORAGE_KEYS.USER_ID,
      STORAGE_KEYS.USER_EMAIL,
    ]);
    navigation.navigate('Login');
  };

  return (
    <DrawerContentScrollView contentContainerStyle={styles.drawerContainer}>
      {/* HEADER */}
      <TouchableOpacity
        style={styles.header}
        onPress={() => {
          navigation.navigate('rootNavigation');
          navigation.closeDrawer();
        }}
      >
        <MaterialCommunityIcons name="brain" size={30} color="#6B5BD2" />
        
        <View>
          <Text style={styles.headerTitle}>Inicio</Text>
          <Text style={styles.headerRole}>{role}</Text>
        </View>
      </TouchableOpacity>

      {/* INVITADO */}
      {role === 'guest' && (
        <View style={styles.guestBox}>
          <Text style={styles.guestTitle}>Modo invitado</Text>
          <Text style={styles.guestText}>
            Iniciá sesión para acceder a todas las funciones
          </Text>
          <TouchableOpacity style={styles.loginBtn} onPress={goToLogin}>
            <Ionicons name="log-in-outline" size={20} color="#03314B" />
            <Text style={styles.loginBtnText}>Iniciar sesión</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* EMPLEADO */}
      {role === 'empleado' && (
        <>
         <DrawerItem
            icon="person-outline"
            text="Mi Cuenta"
            onPress={() => navigation.navigate('profile')}
          />
          <DrawerItem
            icon="briefcase-outline"
            text="Mi Perfil Laboral"
            onPress={() => navigation.navigate('perfilLaboral')}
          />
          <DrawerItem
            icon="document-text-outline"
            text="Mis Postulaciones"
            onPress={() => navigation.navigate('misPostulaciones')}
          />
         
        </>
      )}

      {/* RECLUTADOR */}
      {role === 'reclutador' && (
        <>
           <DrawerItem
            icon="person-outline"
            text="Mi Cuenta"
            onPress={() => navigation.navigate('profile')}
          />
          <DrawerItem
            icon="person-outline"
            text="Perfil Reclutador"
            onPress={() => navigation.navigate('reclutador')}
          />
          
           <DrawerItem
            icon="person-outline"
            text="Postulaciones Recibida"
            onPress={() => navigation.navigate('PostulacionesRecibidas')}
          />
         
        </>
      )}

      {/* ADMIN */}
      {role === 'administrador' && (
        <>
          <DrawerItem
            icon="person-outline"
            text="Mi cuenta"
            onPress={() => navigation.navigate('profile')}
          />
          <DrawerItem
            icon="briefcase-outline"
            text="Mi Perfil Laboral"
            onPress={() => navigation.navigate('perfilLaboral')}
          />
             <DrawerItem
            icon="person-outline"
            text="Perfil Reclutador"
            onPress={() => navigation.navigate('reclutador')}
          />
                    <DrawerItem
            icon="document-text-outline"
            text="Mis Postulaciones"
            onPress={() => navigation.navigate('misPostulaciones')}
          />
            <DrawerItem
            icon="person-outline"
            text="Postulaciones Recibida"
            onPress={() => navigation.navigate('PostulacionesRecibidas')}
          />
           <DrawerItem
            icon="shield-checkmark-outline"
            text="Panel Admin"
            onPress={() => Alert.alert('Panel Admin')}
          />
          

        </>
      )}
      {/* FAMILIAR */}
      {role === 'familiar' && (
        <>
          <DrawerItem
            icon="person-outline"
            text="Mi Cuenta"
            onPress={() => navigation.navigate('profile')}
          />
          <DrawerItem
            icon="person-outline"
            text="Perfil Reclutador"
            onPress={() => navigation.navigate('reclutador')}
          />
            <DrawerItem
            icon="person-outline"
            text="Postulaciones Recibida"
            onPress={() => navigation.navigate('PostulacionesRecibidas')}
          />
        </>
      )}


      {/* LOGOUT */}
      {role && role !== 'guest' && (
        <>
          <DrawerItem
            icon="log-out-outline"
            text="Cerrar sesión"
            onPress={() => setModalVisible(true)}
          />
          <ModalCloseSesion
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
          />
        </>
      )}
    </DrawerContentScrollView>
  );
};


// ---------------------
// Navigator
// ---------------------
const Drawer = createDrawerNavigator();

export default function DrawerNavigation() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          
          width: 260,
        },
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="rootNavigation" component={RootNavigation} />
      <Drawer.Screen
      name="profile"
      component={ProfileScreen}
      options={{
        ...defaultHeaderOptions,
        title: 'Mi Cuenta',
      }}
    />

    <Drawer.Screen
      name="perfilLaboral"
      component={MiPerfilLaboralScreen}
      options={{
        ...defaultHeaderOptions,
        title: 'Mi Perfil Laboral',
      }}
    />

    <Drawer.Screen
      name="reclutador"
      component={Reclutador}
      options={{
        ...defaultHeaderOptions,
        title: 'Perfil Reclutador',
      }}
    />
       <Drawer.Screen
          name="misPostulaciones"
          component={MisPostulacionesScreen}
          options={{
            ...defaultHeaderOptions,
            title: 'Mis Postulaciones',
          }}
        />
         <Drawer.Screen
          name="PostulacionesRecibidas"
          component={PostulacionesRecibida}
          options={{
            ...defaultHeaderOptions,
            title: 'Postulaciones recibidas',
          }}
        />

    </Drawer.Navigator>
  );
}

// ---------------------
// Styles
// ---------------------
const styles = StyleSheet.create({
  drawerContainer: {
    flexGrow: 1,
    
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    
  },
  headerTitle: {
    color: '#220404ff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  headerRole: {
    color: '#6B5BD2',
    fontSize: 12,
    marginLeft: 10,
    textTransform: 'capitalize',
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  drawerItemText: {
    color: '#241919ff',
    fontSize: 18,
    marginLeft: 15,
  },
  guestBox: {
    backgroundColor: '#E3F2FD',
    margin: 15,
    padding: 15,
    borderRadius: 12,
  },
  guestTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#03314B',
    marginBottom: 5,
  },
  guestText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  loginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#32EE88',
    padding: 10,
    borderRadius: 8,
    justifyContent: 'center',
    gap: 6,
  },
  loginBtnText: {
    fontWeight: '700',
    color: '#03314B',
  },
});
