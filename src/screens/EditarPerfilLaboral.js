import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import * as ImagePicker from 'expo-image-picker';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export default function EditarPerfilLaboral({ navigation }) {
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [form, setForm] = useState({
    nombreCompleto: '',
    email: '',
    telefono: '',
    titulo: '',
    sobreMi: '',
    experiencia: '',
    formacion: '',
    localidad: '',
    zona: '',
    preferenciaLaboral: '',
    estado: 'Disponible',
    images: '',
  });

  // 🔐 Cargar perfil
  useEffect(() => {
    const loadPerfil = async () => {
      try {
        const uid = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);

        if (!uid) {
          Alert.alert('Sesión vencida', 'Iniciá sesión nuevamente');
          navigation.replace('Login');
          return;
        }

        setUserId(uid);

        const perfilRef = doc(db, 'perfilLaboral', uid);
        const snap = await getDoc(perfilRef);

        if (!snap.exists()) {
          Alert.alert('Error', 'No existe el perfil laboral');
          navigation.goBack();
          return;
        }

        setForm(prev => ({ ...prev, ...snap.data() }));
      } catch (e) {
        console.log('❌ Error cargando perfil:', e);
        Alert.alert('Error', 'No se pudo cargar el perfil');
      } finally {
        setLoading(false);
      }
    };

    loadPerfil();
  }, []);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  // 💾 Guardar cambios
  const handleGuardar = async () => {
    if (!userId) return;

    try {
      setSaving(true);

      const perfilRef = doc(db, 'perfilLaboral', userId);

      await updateDoc(perfilRef, {
        ...form,
        updatedAt: new Date(),
      });

      Alert.alert('Éxito', 'Perfil actualizado correctamente');
      navigation.goBack();
    } catch (e) {
      console.log('❌ Error actualizando perfil:', e);
      Alert.alert('Error', 'No se pudo actualizar el perfil');
    } finally {
      setSaving(false);
    }
  };

  // 🖼️ Seleccionar imagen
  const pickProfileImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permiso requerido',
        'Se necesita acceso a tus fotos'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      uploadProfileImage(result.assets[0].uri);
    }
  };

  // ☁️ Subir imagen
  const uploadProfileImage = async (uri) => {
    if (!userId) return;

    try {
      setUploadingImage(true);

      const storage = getStorage();
      const imageRef = ref(storage, `perfilLaboral/${userId}.jpg`);

      const response = await fetch(uri);
      const blob = await response.blob();

      await uploadBytes(imageRef, blob);
      const downloadURL = await getDownloadURL(imageRef);

      await updateDoc(doc(db, 'perfilLaboral', userId), {
        images: downloadURL,
      });

      setForm(prev => ({ ...prev, images: downloadURL }));
    } catch (e) {
      console.log('❌ Error subiendo imagen:', e);
      Alert.alert('Error', 'No se pudo subir la imagen');
    } finally {
      setUploadingImage(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={pickProfileImage} disabled={uploadingImage}>
          <Image
            source={{
              uri:
                form.images ||
                'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            style={styles.image}
          />
           <View style={styles.cameraIcon}>
                              <MaterialIcons name="photo-camera" size={18} color="#fff" />
                            </View>
          {uploadingImage && (
            <ActivityIndicator style={styles.loaderImage} />
          )}
        </TouchableOpacity>
        <Text style={styles.title}>Editar Perfil Laboral</Text>
      </View>

      <Input label="Nombre completo" value={form.nombreCompleto} onChange={v => handleChange('nombreCompleto', v)} />
      <Input label="Email" value={form.email} editable={false} />
      <Input label="Teléfono" value={form.telefono} onChange={v => handleChange('telefono', v)} />
      <Input label="Título" value={form.titulo} onChange={v => handleChange('titulo', v)} />
      <Input label="Sobre mí" value={form.sobreMi} onChange={v => handleChange('sobreMi', v)} multiline />
      <Input label="Experiencia" value={form.experiencia} onChange={v => handleChange('experiencia', v)} multiline />
      <Input label="Formación" value={form.formacion} onChange={v => handleChange('formacion', v)} />
      <Input label="Localidad" value={form.localidad} onChange={v => handleChange('localidad', v)} />
      <Input label="Zona" value={form.zona} onChange={v => handleChange('zona', v)} />
      <Input label="Preferencia laboral" value={form.preferenciaLaboral} onChange={v => handleChange('preferenciaLaboral', v)} />

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Estado</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={form.estado}
            onValueChange={v => handleChange('estado', v)}
          >
            <Picker.Item label="Disponible" value="Disponible" />
            <Picker.Item label="Consultar" value="Consultar" />
            <Picker.Item label="No disponible" value="No disponible" />
          </Picker>
        </View>
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={handleGuardar}
        disabled={saving}
      >
        <MaterialIcons name="save" size={22} color="#fff" />
        <Text style={styles.btnText}>
          {saving ? 'Guardando...' : 'Guardar cambios'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// 🔹 Input reutilizable
const Input = ({ label, value, onChange, multiline, editable = true }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={onChange}
      editable={editable}
      multiline={multiline}
      style={[
        styles.input,
        multiline && styles.textArea,
        !editable && styles.disabled,
      ]}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
    cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: '#007bff',
    padding: 6,
    borderRadius: 20,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#1976D2',
    marginBottom: 10,
  },
  loaderImage: {
    position: 'absolute',
    top: 55,
    left: 55,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontWeight: '600',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
  disabled: {
    backgroundColor: '#f2f2f2',
    color: '#777',
  },
  textArea: {
    height: 90,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  btn: {
    flexDirection: 'row',
    backgroundColor: '#1976D2',
    padding: 14,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 8,
  },
});
