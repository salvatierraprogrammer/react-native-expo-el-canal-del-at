import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
  Modal,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';

import { db } from '../firebaseConfg/firebase';
import { STORAGE_KEYS } from '../constants/storageKeys';

import EnviarCVModal from './EnviarCVModal';
import PacientesDetailsItem from './PacientesDetailsItem';

const DURACION_PUBLICACION_DIAS = 2;

const PacientesDetail = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const item = route?.params?.item ?? null;
  const itemDatosEmail = route?.params?.itemDatosEmail ?? {};

  const [estado, setEstado] = useState(item?.estado || 'Disponible');
  const [vencida, setVencida] = useState(false);
  const [reciente, setReciente] = useState(false);

  const [userRol, setUserRol] = useState(null);
  const [userId, setUserId] = useState(null);

  const [yaPostulado, setYaPostulado] = useState(false);
  const [tienePerfilLaboral, setTienePerfilLaboral] = useState(false);
  const [showModalCV, setShowModalCV] = useState(false);

  const vieneDePostulaciones =
    itemDatosEmail && Object.keys(itemDatosEmail).length > 0;

  /* ======================
     POSTULACIÓN
  ====================== */
  const verificarPostulacion = async (uid, publicacionId) => {
    const q = query(
      collection(db, 'mailEnviadosPostulado'),
      where('userIdUsers', '==', uid),
      where('userIdPublicacion', '==', publicacionId)
    );
    const snap = await getDocs(q);
    return !snap.empty;
  };

  /* ======================
     PERFIL LABORAL
  ====================== */
  const verificarPerfilLaboral = async (uid) => {
    try {
      const ref = doc(db, 'perfilLaboral', uid);
      const snap = await getDoc(ref);
      return snap.exists();
    } catch (e) {
      console.log('Error perfil laboral:', e);
      return false;
    }
  };

  /* ======================
     USER DATA
  ====================== */
  const cargarUserData = async () => {
    const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
    const id = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);

    setUserRol(rol);
    setUserId(id);

    if (rol === 'empleado' && id) {
      const existe = await verificarPerfilLaboral(id);
      setTienePerfilLaboral(existe);
    }
  };

  /* ======================
     FECHAS
  ====================== */
  const getFechaCreacion = () => {
    if (!item?.fechaCreacion) return null;
    if (item.fechaCreacion?.seconds) {
      return new Date(item.fechaCreacion.seconds * 1000);
    }
    return item.fechaCreacion instanceof Date ? item.fechaCreacion : null;
  };

  const validarFechas = () => {
    const fecha = getFechaCreacion();
    if (!fecha) return;

    const diffDias =
      (new Date() - fecha) / (1000 * 60 * 60 * 24);

    if (diffDias >= DURACION_PUBLICACION_DIAS) {
      setVencida(true);
      setEstado('Publicación vencida');
    }

    if (diffDias < 1) setReciente(true);
  };

  const formatFecha = () => {
    const fecha = getFechaCreacion();
    return fecha ? fecha.toLocaleDateString('es-AR') : 'Sin fecha';
  };

  /* ======================
     EFFECTS
  ====================== */
  useEffect(() => {
    if (!item) return;

    navigation.setOptions({
      title: item.cliente || 'Detalle',
      headerTitleAlign: 'center',
    });

    validarFechas();
    cargarUserData();
  }, [item]);

  useEffect(() => {
    if (!userId || !item?.id) return;

    verificarPostulacion(userId, item.id).then(setYaPostulado);
  }, [userId, item?.id]);

  /* ======================
     RENDER
  ====================== */
  if (!item) {
    return (
      <View style={styles.center}>
        <Text>Cargando detalle...</Text>
      </View>
    );
  }

  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.imageWrapper}>
          <Image
            source={{
              uri:
                item.photo ||
                'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            style={styles.image}
          />
          {reciente && (
            <View style={styles.badgeReciente}>
              <Text style={styles.badgeText}>PUBLICACIÓN RECIENTE</Text>
            </View>
          )}
        </View>

        <PacientesDetailsItem
          item={item}
          vencida={vencida}
          estado={estado}
          formatFecha={formatFecha}
          userRol={userRol}
          userId={userId}
          itemDatosEmail={itemDatosEmail}
          onChangeEstado={async (nuevo) => {
            setEstado(nuevo);
            await updateDoc(doc(db, 'publicaciones', item.id), {
              estado: nuevo,
            });
          }}
          onEliminar={async () => {
            await deleteDoc(doc(db, 'publicaciones', item.id));
            navigation.goBack();
          }}
        />
      </ScrollView>

      {userRol === 'empleado' && !vencida && !vieneDePostulaciones && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.contactButton,
              yaPostulado && { backgroundColor: '#9E9E9E' },
            ]}
            disabled={yaPostulado}
            onPress={() => {
              if (!tienePerfilLaboral) {
                Alert.alert(
                  'Perfil incompleto',
                  'Para postularte necesitás crear tu perfil laboral',
                  [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                      text: 'Crear perfil',
                      onPress: () =>
                        navigation.navigate('CrearPerfilLaboral'),
                    },
                  ]
                );
                return;
              }
              setShowModalCV(true);
            }}
          >
            <MaterialIcons name="send" size={22} color="#fff" />
            <Text style={styles.contactText}>
              {yaPostulado ? 'Ya postulado' : 'Postularse'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={showModalCV} animationType="slide">
        <EnviarCVModal
          publicacionId={item.id}
          onClose={() => setShowModalCV(false)}
          onSuccess={() => {
            setYaPostulado(true);
            setShowModalCV(false);
          }}
        />
      </Modal>
    </>
  );
};

export default PacientesDetail;

/* ======================
   STYLES
====================== */
const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 140 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  imageWrapper: {
    height: 260,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: { width: '100%', height: '100%' },

  badgeReciente: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#2E7D32',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },

  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 15,
    backgroundColor: '#fff',
  },
  contactButton: {
    backgroundColor: '#1976D2',
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});

