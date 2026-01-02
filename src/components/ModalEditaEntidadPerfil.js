import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import { doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfg/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';

import { MaterialIcons } from '@expo/vector-icons';
export default function ModalEditaEntidadPerfil({
  visible,
  onClose,
  userData,
  onSaved
}) {
  const [form, setForm] = useState({
    nombreEntidad: '',
    whatsapp: '',
    emailLaboral: '',
    photo: ''
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userData) {
      setForm({
        nombreEntidad: userData.nombreEntidad || '',
        whatsapp: userData.whatsapp || '',
        emailLaboral: userData.emailLaboral || ''
      });
    }
  }, [userData]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const guardarPerfil = async () => {
    try {
      setSaving(true);

      let userId = auth.currentUser?.uid;

      if (!userId) {
        userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      }

      if (!userId) {
        throw new Error('No se pudo obtener el userId');
      }

      const ref = doc(db, 'usuarios', userId);

      const dataToSave = {
        nombreEntidad: form.nombreEntidad.trim(),
        whatsapp: form.whatsapp.trim(),
        emailLaboral: form.emailLaboral.trim(),
        updatedAt: new Date()
      };

      await updateDoc(ref, dataToSave);

      onSaved(dataToSave);
      onClose();
    } catch (error) {
      console.log('Error al guardar perfil entidad:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Perfil de la Entidad</Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Input
              label="Nombre de la Entidad"
              value={form.nombreEntidad}
              onChangeText={v => handleChange('nombreEntidad', v)}
            />

            <Input
              label="WhatsApp"
              keyboardType="phone-pad"
              value={form.whatsapp}
              onChangeText={v => handleChange('whatsapp', v)}
            />

            <Input
              label="Email Laboral"
              keyboardType="email-address"
              value={form.emailLaboral}
              onChangeText={v => handleChange('emailLaboral', v)}
            />

          </ScrollView>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.cancel}
              onPress={onClose}
              disabled={saving}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.save,
                saving && { opacity: 0.7 }
              ]}
              onPress={guardarPerfil}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <MaterialIcons name="save" size={20} color="#fff" />
                  <Text style={styles.saveText}>Guardar</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* ---------- Input reutilizable ---------- */

const Input = ({ label, ...props }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput style={styles.input} {...props} />
  </View>
);

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 20
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    maxHeight: '90%'
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center'
  },
  inputGroup: {
    marginBottom: 14
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#444'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  cancel: {
    paddingVertical: 12,
    paddingHorizontal: 20
  },
  cancelText: {
    color: '#444'
  },
  save: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 6
  }
});
