import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const RenovarPublicacionModal = ({ visible, onClose }) => {
  const navigation = useNavigation();

  const handleIrAPlanes = () => {
    onClose(); // cerrar modal
    navigation.navigate('Planes'); // 👈 nombre exacto del screen
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <MaterialCommunityIcons
            name="refresh"
            size={36}
            color="#1976D2"
          />

          <Text style={styles.title}>Renovar publicación</Text>

          <Text style={styles.text}>
            Esta publicación está vencida.
            {'\n'}
            Para renovarla debés seleccionar un plan.
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.confirm}
              onPress={handleIrAPlanes}
            >
              <Text style={styles.confirmText}>Ver planes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RenovarPublicacionModal;

/* ---------------- styles ---------------- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    width: '85%',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  text: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  cancel: {
    color: '#777',
  },
  confirm: {
    backgroundColor: '#1976D2',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },
});
