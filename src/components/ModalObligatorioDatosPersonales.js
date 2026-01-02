import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';

import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
export default function ModalObligatorioDatosPersonales({
  visible,
  userData,
  onClose,
  onSaved
}) {
  const navigation = useNavigation();
  const [dni, setDni] = useState('');
  const [telefono, setTelefono] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userData) {
      setDni(userData.dni?.toString() || '');
      setTelefono(userData.phoneNumber || '');
    }
  }, [userData]);

  const handleSave = async () => {
    if (!dni || !telefono) {
      Alert.alert(
        'Datos requeridos',
        'Necesitamos tu DNI y teléfono para continuar.'
      );
      return;
    }

    if (!/^\d+$/.test(dni)) {
      Alert.alert('DNI inválido', 'El DNI debe contener solo números');
      return;
    }

    try {
      setSaving(true);
      const userRef = doc(db, 'usuarios', userData.userId);

      const payload = {
        dni,
        phoneNumber: telefono,
        updatedAt: new Date()
      };

      await updateDoc(userRef, payload);
      onSaved(payload);
      onClose();
    } catch (error) {
      console.log('Error actualizando datos:', error);
      Alert.alert('Error', 'No se pudieron guardar los datos');
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    onClose?.();
    navigation.navigate('Home');
  };

  if (!userData) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Cerrar */}
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <MaterialIcons name="close" size={24} color="#555" />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            <MaterialIcons name="person" size={42} color="#1976D2" />
            <Text style={styles.title}>Datos personales</Text>
            <Text style={styles.info}>
              Antes de continuar, necesitamos que completes estos datos
              obligatorios.
            </Text>
          </View>

          {/* DNI */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="badge" size={22} color="#777" style={styles.inputIcon} />
            <TextInput
              placeholder="DNI"
              value={dni}
              onChangeText={setDni}
              keyboardType="numeric"
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          {/* Teléfono */}
          <View style={styles.inputContainer}>
            <MaterialIcons
              name="phone"
              size={22}
              color="#777"
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="Teléfono"
              value={telefono}
              onChangeText={setTelefono}
              keyboardType="phone-pad"
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          {/* Botón */}
          {saving ? (
            <ActivityIndicator size="large" color="#1976D2" />
          ) : (
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <MaterialIcons name="check-circle" size={22} color="#fff" />
              <Text style={styles.saveText}>Guardar y continuar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    elevation: 6
  },
  closeButton: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10
  },
  header: {
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 6
  },
  info: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 6
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    backgroundColor: '#fafafa'
  },
  inputIcon: {
    marginRight: 8
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333'
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#1976D2',
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 15
  }
});
