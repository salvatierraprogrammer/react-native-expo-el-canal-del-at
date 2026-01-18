import React, { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Entypo } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc } from 'firebase/firestore';

import { db } from '../firebaseConfg/firebase';
import ModalFormPublicar from '../components/ModalFormPublicar';
import Pacientes from './Pacientes';
import CasosDisponibles from '../components/CasosDisponibles';
import MisPublicacionesCard from '../components/MisPublicacionesCard';

const HomeScreen = () => {
  const [showModal, setShowModal] = useState(false);
  const [userRol, setUserRol] = useState('guest');
  const [userData, setUserData] = useState(null);

  const navigation = useNavigation();

  /* =========================
     LOAD USER DATA
  ========================= */
  useFocusEffect(
  useCallback(() => {
    let isActive = true;

    const loadUserData = async () => {
      const session = await AsyncStorage.getItem('@session');
      const userId = await AsyncStorage.getItem('@userId');

      if (session === 'user' && userId) {
        const snap = await getDoc(doc(db, 'usuarios', userId));
        if (snap.exists() && isActive) {
          const data = snap.data();
          setUserRol(data.userRol || 'usuario');
          setUserData(data);
        }
      }
    };

    loadUserData();

    return () => {
      isActive = false;
    };
  }, [])
);



  /* =========================
     VALIDACIONES
  ========================= */
  const canPublish =
    userRol === 'reclutador' || userRol === 'administrador' || userRol === 'familiar';

  const perfilReclutadorCompleto = () => {
    return (
      userData?.nombreEntidad &&
      userData?.whatsapp &&
      userData?.emailLaboral
    );
  };

  const handlePublicar = () => {
    if (!perfilReclutadorCompleto()) {
      Alert.alert(
        'Perfil incompleto',
        'Para publicar casos necesitás completar el perfil de entidad',
        [
          {
            text: 'Ir al perfil',
            onPress: () => navigation.navigate('reclutador'),
          },
          { text: 'Cancelar', style: 'cancel' },
        ]
      );
      return;
    }

    setShowModal(true);
  };

  /* =========================
     HEADER
  ========================= */
  const renderHeader = () => (
    <>
      <Text style={styles.title}>Buscar Pacientes</Text>

      {canPublish && (
        <View style={styles.buttonsWrapper}>
          <TouchableOpacity
            style={styles.cardButton}
            onPress={handlePublicar}
          >
            <Text style={styles.cardText}>
              Publicar caso / búsqueda
            </Text>
            <Entypo name="add-to-list" size={22} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => navigation.navigate('MisPublicaciones')}
          >
            <Text style={styles.cardText}>Mis publicaciones</Text>
            <Entypo name="list" size={22} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => navigation.navigate('PostulacionesRecibidas')}
          >
            <Text style={styles.cardText}>Postulaciones Recibidas</Text>
            <Entypo name="list" size={22} color="#333" />
          </TouchableOpacity>

          
        </View>
      )}
    </>
  );

  /* =========================
     RENDER
  ========================= */
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={renderHeader}
        data={[1]}
        renderItem={() => (
          <>
            {canPublish ? (
              <MisPublicacionesCard />
            ) : (
              <>
                <Pacientes />
                <CasosDisponibles />
              </>
            )}
          </>
        )}
      />

      {/* MODAL PUBLICAR */}
      <ModalFormPublicar
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={() => setShowModal(false)}
      />

      {/* FAB */}
      {canPublish && (
        <TouchableOpacity
          style={styles.fab}
          onPress={handlePublicar}
          activeOpacity={0.8}
        >
          <Entypo name="plus" size={28} color="#fff" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    backgroundColor: '#f4f6f9',
  },

  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },

  title: {
    textAlign: 'center',
    fontSize: 22,
    marginVertical: 15,
    fontWeight: '700',
    color: '#1c1c1c',
  },

  buttonsWrapper: {
    marginBottom: 20,
    marginTop: 10,
    alignItems: 'center',
  },

  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginVertical: 6,
    width: '85%',
    elevation: 3,
  },

  cardText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
