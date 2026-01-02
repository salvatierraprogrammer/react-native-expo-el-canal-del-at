import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db, storage } from '../firebaseConfg/firebase';
import { STORAGE_KEYS } from '../constants/storageKeys';
import ModalEditarDatosPersonales from '../components/ModalEditarDatosPersonales';
import { MaterialIcons } from '@expo/vector-icons';
import COLORS from '../theme/colors';

export default function ProfileScreen() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const Divider = () => <View style={styles.divider} />;

  /* ================== CARGAR USUARIO ================== */
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
        if (!userId) return;

        const refUser = doc(db, 'usuarios', userId);
        const snap = await getDoc(refUser);

        if (snap.exists()) {
          setUserData({ ...snap.data(), userId });
        }
      } catch (e) {
        console.log('Error cargando usuario:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  /* ================== ABRIR GALERÍA ================== */
  const pickImage = async () => {
    if (uploading) return;

    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permiso requerido',
        'Necesitamos permiso para acceder a tus fotos'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      uploadImage(result.assets[0].uri);
    }
  };

  /* ================== SUBIR IMAGEN ================== */
  const uploadImage = async (uri) => {
    try {
      setUploading(true);

      const userId = userData.userId;
      const userRef = doc(db, 'usuarios', userId);

      // borrar imagen anterior
      if (userData.photoPath) {
        try {
          await deleteObject(ref(storage, userData.photoPath));
        } catch {}
      }

      const response = await fetch(uri);
      const blob = await response.blob();

      const imagePath = `profilePhotos/${userId}_${Date.now()}.jpg`;
      const imageRef = ref(storage, imagePath);

      await uploadBytes(imageRef, blob);
      const downloadURL = await getDownloadURL(imageRef);

      await updateDoc(userRef, {
        photo: downloadURL,
        photoPath: imagePath,
      });

      await AsyncStorage.setItem(STORAGE_KEYS.PHOTO, downloadURL);

      setUserData(prev => ({
        ...prev,
        photo: downloadURL,
        photoPath: imagePath,
      }));
    } catch (error) {
      console.log('ERROR SUBIENDO IMAGEN:', error);
      Alert.alert('Error', 'No se pudo subir la imagen');
    } finally {
      setUploading(false);
    }
  };

  /* ================== RENDER ================== */
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.center}>
        <Text>No hay datos del usuario</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER */}
      <View style={styles.profileHeader}>
        <TouchableOpacity onPress={pickImage} activeOpacity={0.8}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri:
                  userData.photo ||
                  'https://cdn-icons-png.flaticon.com/512/149/149071.png',
              }}
              style={styles.profileImage}
            />
            <View style={styles.cameraIcon}>
              <MaterialIcons
                name="photo-camera"
                size={18}
                color={COLORS.textOnPrimary}
              />
            </View>
          </View>
        </TouchableOpacity>

        <Text style={styles.username}>
          {userData.nombre} {userData.apellido}
        </Text>
        <Text style={styles.role}>{userData.userRol}</Text>

        {uploading && (
          <ActivityIndicator color={COLORS.textOnPrimary} />
        )}
      </View>

      {/* INFO CARD */}
      <View style={styles.infoCard}>
        <InfoRow icon="badge" label="DNI" value={userData.dni} />
        <Divider />
        <InfoRow icon="email" label="Email" value={userData.email} />
        <Divider />
        <InfoRow
          icon="phone"
          label="Teléfono"
          value={userData.phoneNumber}
        />
      </View>

      {/* EDITAR */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => setShowEditModal(true)}
      >
        <MaterialIcons name="edit" size={22} color={COLORS.textOnPrimary} />
        <Text style={styles.editButtonText}>Editar perfil</Text>
      </TouchableOpacity>

      <ModalEditarDatosPersonales
        visible={showEditModal}
        userData={userData}
        onClose={() => setShowEditModal(false)}
        onSaved={(data) =>
          setUserData(prev => ({ ...prev, ...data }))
        }
      />
    </ScrollView>
  );
}

/* ================== INFO ROW ================== */
const InfoRow = ({ icon, label, value }) => (
  <View style={styles.row}>
    <MaterialIcons name={icon} size={22} color={COLORS.primary} />
    <View style={{ marginLeft: 10 }}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || '-'}</Text>
    </View>
  </View>
);

/* ================== STYLES ================== */
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    paddingBottom: 30,
  },

  profileHeader: {
    backgroundColor: COLORS.primary,
    paddingVertical: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },

  avatarWrapper: {
    position: 'relative',
  },

  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: COLORS.card,
  },

  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    backgroundColor: COLORS.primaryDark,
    padding: 6,
    borderRadius: 20,
  },

  username: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
    marginTop: 12,
  },

  role: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 2,
  },

  infoCard: {
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    elevation: 4,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },

  label: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  value: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 6,
  },

  editButton: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    marginTop: 25,
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  editButtonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: '600',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
