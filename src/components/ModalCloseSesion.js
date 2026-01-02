import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { clearUser } from '../redux/slice/authSlice';
import { signOut } from 'firebase/auth';
import { auth } from '../firebaseConfg/firebase';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { useNavigation } from '@react-navigation/native';

const ModalCloseSesion = ({ visible, onClose }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      // ⚡ Cerrar sesión en Firebase si existe
      if (auth.currentUser) {
        await signOut(auth);
      }

      // 🧹 Limpiar estado de Redux
      dispatch(clearUser());

      // 💾 Limpiar AsyncStorage
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.SESSION,
        STORAGE_KEYS.USER_ID,
        STORAGE_KEYS.USER_ROLE,
        STORAGE_KEYS.USER_EMAIL,
      ]);

      // 🔁 Reset de navegación
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });

      // Cerrar modal si existe función
      onClose && onClose();
    } catch (error) {
      console.log('❌ Error al cerrar sesión:', error);
      Alert.alert('Error', 'No se pudo cerrar sesión. Intenta nuevamente.');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>¿Seguro que deseas cerrar sesión?</Text>

          <TouchableOpacity onPress={onClose} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: 280,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 20,
    elevation: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  cancelBtn: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#aaa',
    marginBottom: 10,
  },
  cancelText: {
    textAlign: 'center',
    color: '#555',
    fontWeight: '600',
  },
  logoutBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#D32F2F',
  },
  logoutText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '700',
  },
});

export default ModalCloseSesion;
