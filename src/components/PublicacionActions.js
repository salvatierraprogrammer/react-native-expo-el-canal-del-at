import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Alert, Switch } from 'react-native';
import { Picker } from "@react-native-picker/picker";
import { MaterialIcons } from '@expo/vector-icons';

const PublicacionActions = ({
  item,
  onChangeEstado = () => {},
  onEliminar = () => {},
  onToggleActivo = () => {}
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoEstado, setNuevoEstado] = useState(item.estado);
  const [activo, setActivo] = useState(item.estado === 'Activo');

  const esVencida = item.estado === 'Publicación vencida';

  const handleConfirmarEstado = () => {
    onChangeEstado(nuevoEstado);
    setModalVisible(false);
  };

  const handleEliminar = () => {
    Alert.alert(
      'Eliminar Publicación',
      '¿Estás seguro de eliminar esta publicación? ¡No podrás deshacerlo!',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: onEliminar }
      ]
    );
  };

  const toggleActivo = () => {
    const nuevoActivo = !activo;
    setActivo(nuevoActivo);
    onToggleActivo(nuevoActivo);

    Alert.alert(
      'Estado de publicación',
      nuevoActivo
        ? 'Tu publicación está activada. Los Acompañantes Terapéuticos podrán verla.'
        : 'Tu publicación ha sido desactivada.'
    );
  };

  return (
    <View style={styles.buttonGroup}>

      {/* Cambiar estado */}
      <TouchableOpacity
        style={[styles.button, esVencida && styles.disabledButton]}
        onPress={() => setModalVisible(true)}
      >
        <MaterialIcons name="edit" size={20} color="#fff" style={{ marginRight: 6 }} />
        <Text style={styles.buttonText}>Cambiar Estado</Text>
      </TouchableOpacity>

      {/* Switch Activar/Desactivar */}
      <View style={[styles.button, activo ? styles.activeButton : styles.inactiveButton, { flexDirection: 'row', justifyContent:'space-between' }]}>
        <Text style={styles.buttonText}>{activo ? 'Activo' : 'Inactivo'}</Text>
        <Switch
          value={activo}
          onValueChange={toggleActivo}
          trackColor={{ false: '#77716bff', true: '#acb4acff' }}
          thumbColor="#fff"
        />
      </View>


      {/* Eliminar solo icono */}
      <TouchableOpacity
        style={[styles.button, styles.deleteButton]}
        onPress={handleEliminar}
      >
        <MaterialIcons name="delete" size={20} color="#fff" />
      </TouchableOpacity>

      {/* Modal Picker */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Cambiar Estado</Text>

            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={nuevoEstado}
                onValueChange={setNuevoEstado}
                style={styles.picker}
              >
                <Picker.Item label="Urgente" value="Urgente" />
                <Picker.Item label="Disponible" value="Disponible" />
                <Picker.Item label="No Disponible" value="No Disponible" />
              </Picker>
            </View>

            <TouchableOpacity style={styles.modalButton} onPress={handleConfirmarEstado}>
              <Text style={styles.modalButtonText}>Confirmar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalButton, styles.modalCancelButton]}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default PublicacionActions;

const styles = StyleSheet.create({
  buttonGroup: { marginTop: 20, flexDirection:'row', justifyContent:'space-between', flexWrap:'wrap', gap:10 },

  button: {
    flex:1,
    minWidth:120,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#1976D2',
    alignItems:'center',
    marginBottom:10
  },
  activeButton: { backgroundColor: '#388E3C' },
  inactiveButton: { backgroundColor: '#F57C00' },
  deleteButton: { backgroundColor: '#D32F2F' },

  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  disabledButton: { backgroundColor: '#B0BEC5' },

  modalOverlay: { flex:1, backgroundColor:'rgba(0,0,0,0.4)', justifyContent:'center', alignItems:'center' },
  modalContent:{
    width:'85%', backgroundColor:'#fff', borderRadius:12, padding:25, alignItems:'center',
    shadowColor:'#000', shadowOpacity:0.2, shadowOffset:{width:0,height:4}, shadowRadius:8,
  },
  modalTitle:{ fontSize:20, fontWeight:'bold', marginBottom:20, color:'#1976D2', textAlign:'center' },

  pickerWrapper:{
    width:'100%',
    borderWidth:1,
    borderColor:'#ddd',
    borderRadius:8,
    overflow:'hidden',
    marginBottom:20
  },
  picker:{ width:'100%' },

  modalButton:{
    backgroundColor:'#1976D2',
    paddingVertical:14,
    borderRadius:10,
    width:'100%',
    marginBottom:12,
    alignItems:'center'
  },
  modalCancelButton:{ backgroundColor:'#B0BEC5' },
  modalButtonText:{ color:'#fff', fontWeight:'600', fontSize:16 }
});
