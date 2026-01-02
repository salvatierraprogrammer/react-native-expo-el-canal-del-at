import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert
} from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';

import { MaterialIcons } from '@expo/vector-icons';
export default function ModalEditarDatosPersonales({
  visible,
  userData,
  onClose,
  onSaved
}) {
  const [dni, setDni] = useState('');
  const [telefono, setTelefono] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [saving, setSaving] = useState(false);

  /* 🔄 CARGAR DATOS ACTUALES */
useEffect(() => {
  if (userData) {
    setNombre(userData.nombre || '');
    setApellido(userData.apellido || '');
    setDni(userData.dni?.toString() || '');
    setTelefono(userData.phoneNumber || '');
  }
}, [userData]);


  /* 💾 GUARDAR */
 const handleSave = async () => {
  if (!nombre || !apellido || !dni || !telefono) {
    Alert.alert('Campos obligatorios', 'Completá todos los campos');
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
      nombre: nombre.trim(),
      apellido: apellido.trim(),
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

  if (!userData) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Editar datos personales</Text>

          <Text style={styles.username}>
            {userData.nombre} {userData.apellido}
          </Text>
           <TextInput
            placeholder="nombre"
            value={nombre}
            onChangeText={setNombre}
            style={styles.input}
          />

          <TextInput
            placeholder="apellido"
            value={apellido}
            onChangeText={setApellido}
            style={styles.input}
          />


          <TextInput
            placeholder="DNI"
            value={dni}
            onChangeText={setDni}
            keyboardType="numeric"
            style={styles.input}
          />

          <TextInput
            placeholder="Teléfono"
            value={telefono}
            onChangeText={setTelefono}
            keyboardType="phone-pad"
            style={styles.input}
          />

          {saving ? (
            <ActivityIndicator size="large" color="#007bff" />
          ) : (
            <>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
              >
                <MaterialIcons name="save" size={22} color="#fff" />
                <Text style={styles.saveText}>Guardar</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={onClose}>
                <Text style={styles.cancel}>Cancelar</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20
  },
  username: {
  textAlign: 'center',
  fontSize: 16,
  fontWeight: '600',
  marginBottom: 15,
  color: '#444'
},

  modal: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12
  },
  saveButton: {
    flexDirection: 'row',
    backgroundColor: '#007bff',
    padding: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8
  },
  cancel: {
    marginTop: 15,
    textAlign: 'center',
    color: '#666'
  }
});
