import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfg/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ModalEditaEntidadPerfil from '../components/ModalEditaEntidadPerfil';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';

import ModalObligatorioDatosPersonales from '../components/ModalObligatorioDatosPersonales';

export default function Reclutador() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showModalObligatorio, setShowModalObligatorio] = useState(false);

  const navigation = useNavigation();
  const Divider = () => <View style={styles.divider} />;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        let userId = auth.currentUser?.uid;
        if (!userId) userId = await AsyncStorage.getItem('@userId');
        if (!userId) return;

        const userRef = doc(db, 'usuarios', userId);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const data = userSnap.data();
          setUserData(data);

          // Si falta DNI o teléfono
          if (!data.dni || !data.phoneNumber) {
            setShowModalObligatorio(true);
          } else {
            // Perfil entidad incompleto
            const perfilIncompleto = !data.nombreEntidad || !data.whatsapp || !data.emailLaboral;
            if (perfilIncompleto) setShowModal(true);
          }
        }
      } catch (error) {
        console.log('Error al obtener usuario:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

const handleEditPerfil = () => {
  if (!userData) return;

  const faltanDatosPersonales =
    !userData.dni ||
    !userData.phoneNumber ||
    userData.dni.trim() === '' ||
    userData.phoneNumber.trim() === '';

  if (faltanDatosPersonales) {
    setShowModalObligatorio(true);
    return;
  }

  // Si llegó acá, puede editar info laboral
  setShowModal(true);
};


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!userData) {
    return (
      <View style={styles.center}>
        <Text>No se encontraron datos del usuario.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.avatarWrapper}
          onPress={() => navigation.navigate('profile')}
          activeOpacity={0.8}
        >
          <Image
            source={{
              uri: userData.photo || 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            style={styles.profileImage}
          />
          <View style={styles.cameraIcon}>
            <MaterialIcons name="photo-camera" size={18} color="#fff" />
          </View>
        </TouchableOpacity>

        <Text style={styles.username}>
          {userData.nombreEntidad || 'Entidad sin nombre'}
        </Text>
        <Text style={styles.userRole}>Reclutador</Text>
      </View>

      {/* INFO CARD */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Información Laboral</Text>

        <InfoRow icon="business" label="Entidad" value={userData.nombreEntidad} />
        <Divider />

        <InfoRow icon="whatsapp" label="WhatsApp" value={userData.whatsapp} />
        <Divider />

        <InfoRow icon="email" label="Email Laboral" value={userData.emailLaboral} />
      </View>

      {/* BOTÓN */}
      <TouchableOpacity style={styles.primaryButton} onPress={handleEditPerfil}>
        <MaterialIcons name="edit" size={20} color="#fff" />
        <Text style={styles.primaryButtonText}>Editar información laboral</Text>
      </TouchableOpacity>

      {/* MODALES */}
      <ModalEditaEntidadPerfil
        visible={showModal}
        userData={userData}
        onClose={() => setShowModal(false)}
        onSaved={(data) => setUserData(prev => ({ ...prev, ...data }))}
      />

      <ModalObligatorioDatosPersonales
        visible={showModalObligatorio}
        userData={userData}
        onClose={() => {
          setShowModalObligatorio(false);
          navigation.navigate('Home'); // LLEVA A HOME si el usuario cierra sin completar
        }}
        onSaved={(datos) => {
          setUserData(prev => ({ ...prev, ...datos }));
          setShowModalObligatorio(false);
        }}
      />
    </ScrollView>
  );
}

/* ---------- InfoRow ---------- */
const InfoRow = ({ icon, label, value }) => {
  const isWhatsapp = icon === 'whatsapp';

  return (
    <View style={styles.row}>
      {isWhatsapp ? (
        <FontAwesome name="whatsapp" size={22} color="#25D366" />
      ) : (
        <MaterialIcons name={icon} size={22} color="#007bff" />
      )}
      <View style={styles.rowContent}>
        <Text style={styles.cardLabel}>{label}</Text>
        <Text style={styles.cardValue}>{value || '—'}</Text>
      </View>
    </View>
  );
};

/* ---------- Styles ---------- */
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f4f8',
    paddingBottom: 40,
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  /* HEADER */
  header: {
    backgroundColor: '#0a3d62',
    paddingVertical: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 25,
  },
  avatarWrapper: {
    position: 'relative',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#fff',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    backgroundColor: '#007bff',
    padding: 6,
    borderRadius: 20,
  },
  username: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginTop: 12,
    textAlign: 'center',
  },
  userRole: {
    fontSize: 14,
    color: '#dcdde1',
    marginTop: 4,
  },
  /* CARD */
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    elevation: 4,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  rowContent: {
    marginLeft: 14,
  },
  cardLabel: {
    fontSize: 13,
    color: '#777',
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 6,
  },
  /* BUTTON */
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007bff',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 14,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});