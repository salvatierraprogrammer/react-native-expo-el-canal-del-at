import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { auth, db, storage } from '../firebaseConfg/firebase';
import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const EnviarCVModal = ({ publicacionId, onClose, onSuccess }) => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(null);
  const [publicacionData, setPublicacionData] = useState(null);

  /* -----------------------------
     DATA
  ------------------------------*/
  useEffect(() => {
    const fetchPublicacion = async () => {
      if (!publicacionId) return;
      const snap = await getDoc(doc(db, 'publicaciones', publicacionId));
      if (snap.exists()) setPublicacionData(snap.data());
    };
    fetchPublicacion();
  }, [publicacionId]);

  useEffect(() => {
    const fetchPerfil = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const snap = await getDoc(doc(db, 'perfilLaboral', user.uid));
      if (snap.exists()) {
        const data = snap.data();
        if (data.nombreCompleto) {
          const partes = data.nombreCompleto.split(' ');
          setNombre(partes[0] || '');
          setApellido(partes.slice(1).join(' ') || '');
        }
        if (data.email) setEmail(data.email);
      }
    };
    fetchPerfil();
  }, []);

  const yaExistePostulacion = async (userId, publicacionId) => {
    const q = query(
      collection(db, 'mailEnviadosPostulado'),
      where('userIdUsers', '==', userId),
      where('userIdPublicacion', '==', publicacionId)
    );
    const snap = await getDocs(q);
    return !snap.empty;
  };

  /* -----------------------------
     ACTIONS
  ------------------------------*/
  const pickCV = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ],
    });

    if (result.type === 'success') {
      setCv({
        name: result.name,
        uri: result.uri,
        type: result.mimeType,
      });
    }
  };

  const handleSubmit = async () => {
    if (!nombre || !apellido || !email || !descripcion) {
      Alert.alert('Campos incompletos', 'Por favor completá todos los datos');
      return;
    }

    setLoading(true);

    try {
      const user = auth.currentUser;
      if (!user) return;

      const existe = await yaExistePostulacion(user.uid, publicacionId);
      if (existe) {
        Alert.alert(
          'Postulación existente',
          'Ya enviaste tu CV a esta publicación'
        );
        onClose?.();
        return;
      }

      let cvUrl = null;
      if (cv) {
        const blob = await (await fetch(cv.uri)).blob();
        const storageRef = ref(
          storage,
          `cvs/${user.uid}_${Date.now()}_${cv.name}`
        );
        await uploadBytes(storageRef, blob);
        cvUrl = await getDownloadURL(storageRef);
      }

      await addDoc(collection(db, 'mailEnviadosPostulado'), {
        userIdUsers: user.uid,
        userIdPublicacion: publicacionId,
        userIdReclutador: publicacionData?.userId || null,
        NombreCliente: publicacionData?.cliente || '',
        numeroPaciente: publicacionData?.paciente || '',
        nombre,
        apellido,
        email,
        descripcion,
        cvUrl,
        estado: 'Enviado',
        fechaEnvio: new Date(),
      });

      Alert.alert('Postulación enviada', 'Tu CV fue enviado correctamente');
      onSuccess?.();
      onClose?.();
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  /* -----------------------------
     UI
  ------------------------------*/
  return (
    <ScrollView contentContainerStyle={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Postulación</Text>
        <Text style={styles.subtitle}>
          Este perfil será enviado al reclutador responsable del caso
        </Text>

        {/* DATOS */}
        <View style={styles.section}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={[
              styles.input,
              focused === 'nombre' && styles.inputFocused,
            ]}
            value={nombre}
            onChangeText={setNombre}
            onFocus={() => setFocused('nombre')}
            onBlur={() => setFocused(null)}
          />

          <Text style={styles.label}>Apellido</Text>
          <TextInput
            style={[
              styles.input,
              focused === 'apellido' && styles.inputFocused,
            ]}
            value={apellido}
            onChangeText={setApellido}
            onFocus={() => setFocused('apellido')}
            onBlur={() => setFocused(null)}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[
              styles.input,
              email && styles.inputDisabled,
            ]}
            value={email}
            editable={!email}
            keyboardType="email-address"
          />
        </View>

        {/* DESCRIPCIÓN */}
        <View style={styles.section}>
          <Text style={styles.label}>Mensaje al reclutador</Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              focused === 'descripcion' && styles.inputFocused,
            ]}
            value={descripcion}
            onChangeText={setDescripcion}
            multiline
            onFocus={() => setFocused('descripcion')}
            onBlur={() => setFocused(null)}
            placeholder="Contanos brevemente tu experiencia o disponibilidad"
          />
        </View>

        {/* CV */}
        <TouchableOpacity
          style={[
            styles.cvBox,
            cv && styles.cvBoxSuccess,
          ]}
          onPress={pickCV}
        >
          <MaterialIcons
            name={cv ? 'check-circle' : 'attach-file'}
            size={22}
            color={cv ? '#2E7D32' : '#1976D2'}
          />
          <Text
            style={[
              styles.cvText,
              cv && { color: '#2E7D32' },
            ]}
          >
            {cv ? 'CV adjuntado correctamente' : 'Adjuntar CV (PDF o Word)'}
          </Text>
        </TouchableOpacity>

        {/* ACTIONS */}
        <TouchableOpacity
          disabled={loading}
          style={[
            styles.submit,
            loading && styles.submitDisabled,
          ]}
          onPress={handleSubmit}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Enviar postulación</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose}>
          <Text style={styles.cancel}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default EnviarCVModal;

/* -----------------------------
   STYLES
------------------------------*/
const styles = StyleSheet.create({
  overlay: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#F7F9FC',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2933',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 24,
    color: '#6B7280',
    fontSize: 14,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    color: '#374151',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    backgroundColor: '#FAFAFA',
    fontSize: 15,
  },
  inputFocused: {
    borderColor: '#1976D2',
    backgroundColor: '#FFFFFF',
  },
  inputDisabled: {
    backgroundColor: '#F1F5F9',
    color: '#6B7280',
  },
  textArea: {
    height: 110,
    textAlignVertical: 'top',
  },
  cvBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1976D2',
    backgroundColor: '#E3F2FD',
    marginBottom: 24,
  },
  cvBoxSuccess: {
    borderColor: '#2E7D32',
    backgroundColor: '#E8F5E9',
  },
  cvText: {
    fontWeight: '600',
    color: '#1976D2',
  },
  submit: {
    backgroundColor: '#1976D2',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  submitDisabled: {
    backgroundColor: '#90CAF9',
  },
  submitText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  cancel: {
    textAlign: 'center',
    marginTop: 18,
    color: '#C62828',
    fontWeight: '600',
  },
});
