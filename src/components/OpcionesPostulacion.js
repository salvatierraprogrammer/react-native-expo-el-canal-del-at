import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import { MaterialIcons } from '@expo/vector-icons';

const OpcionesPostulacion = ({ item, onUpdate }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  const handleRechazar = async () => {
    try {
      await updateDoc(doc(db, 'mailEnviadosPostulado', item.id), {
        estado: 'Rechazado',
      });
      Alert.alert('Éxito', 'Postulación rechazada');
      onUpdate();
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'No se pudo rechazar la postulación');
    }
    setMenuVisible(false);
  };

  const handleEliminar = async () => {
    try {
      await deleteDoc(doc(db, 'mailEnviadosPostulado', item.id));
      Alert.alert('Éxito', 'Postulación eliminada');
      onUpdate();
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'No se pudo eliminar la postulación');
    }
    setMenuVisible(false);
  };

  const handleMarcarVisto = async () => {
    try {
      await updateDoc(doc(db, 'mailEnviadosPostulado', item.id), {
        visto: true,
      });
      Alert.alert('Éxito', 'Postulación marcada como vista');
      onUpdate();
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'No se pudo actualizar');
    }
    setMenuVisible(false);
  };

  return (
    <View style={{ marginTop: 8 }}>
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setMenuVisible(!menuVisible)}
      >
        <MaterialIcons name="more-vert" size={22} color="#555" />
      </TouchableOpacity>

      {menuVisible && (
        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem} onPress={handleRechazar}>
            <Text style={styles.menuText}>Rechazar AT</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleEliminar}>
            <Text style={styles.menuText}>Eliminar postulación</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleMarcarVisto}>
            <Text style={styles.menuText}>Marcar como visto</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  menuButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 6,
  },
  menu: {
    position: 'absolute',
    right: 8,
    top: 36,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    zIndex: 10,
  },
  menuItem: {
    padding: 10,
    borderBottomColor: '#ddd',
    borderBottomWidth: 1,
  },
  menuText: {
    fontSize: 14,
    color: '#333',
  },
});

export default OpcionesPostulacion;
