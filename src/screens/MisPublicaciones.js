import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, query, where, getDocs } from 'firebase/firestore';

import PacientesItem from '../components/PacientesItem';
import LoadingModal from '../components/LoadingModal';
import { db } from '../firebaseConfg/firebase';

const MisPublicaciones = () => {
  const [misCasos, setMisCasos] = useState([]);
  const [userId, setUserId] = useState(null);

  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingData, setLoadingData] = useState(true);
const ordenarPublicaciones = (data = []) => {
  return [...data].sort((a, b) => {
    // 1️⃣ Urgente primero
    if (a.estado === 'Urgente' && b.estado !== 'Urgente') return -1;
    if (a.estado !== 'Urgente' && b.estado === 'Urgente') return 1;

    // 2️⃣ Más reciente primero
    const fechaA = a.fechaCreacion?.toDate
      ? a.fechaCreacion.toDate()
      : new Date(a.fechaCreacion);

    const fechaB = b.fechaCreacion?.toDate
      ? b.fechaCreacion.toDate()
      : new Date(b.fechaCreacion);

    return fechaB - fechaA;
  });
};

  /* -----------------------------
     Cargar userId
  ----------------------------- */
  useEffect(() => {
    const loadUser = async () => {
      const storedUserId = await AsyncStorage.getItem('@userId');
      setUserId(storedUserId);
      setLoadingUser(false);
    };
    loadUser();
  }, []);

  /* -----------------------------
     Cargar publicaciones
  ----------------------------- */
useEffect(() => {
  if (loadingUser) return; // ⛔ Esperar a saber si hay usuario

  if (!userId) {
    setLoadingData(false);
    return;
  }

  const cargarPublicaciones = async () => {
    try {
      const ref = collection(db, 'publicaciones');
      const q = query(ref, where('userId', '==', userId));
      const snap = await getDocs(q);

      const lista = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMisCasos(lista);
    } catch (error) {
      console.log('❌ Error cargando publicaciones:', error);
    } finally {
      setLoadingData(false);
    }
  };

  cargarPublicaciones();
}, [userId, loadingUser]);


  const loading = loadingUser || loadingData;
  const dataOrdenada = ordenarPublicaciones(misCasos);

  /* -----------------------------
     UI
  ----------------------------- */
  return (
    <SafeAreaView style={styles.container}>
      {/* MODAL DE CARGA */}
      <LoadingModal
        visible={loading}
        text="Cargando tus publicaciones"
        subtext="Estamos preparando tus casos"
        
      />

      {/* SIN SESIÓN */}
      {!loading && !userId && (
        <View style={styles.center}>
          <Text style={styles.empty}>
            Debes iniciar sesión para ver tus publicaciones
          </Text>
        </View>
      )}

      {/* SIN CASOS */}
      {!loading && userId && misCasos.length === 0 && (
        <View style={styles.center}>
          <Text style={styles.title}>
            No tienes publicaciones aún
          </Text>
          <Text style={styles.subtitle}>
            Cuando publiques un caso aparecerá aquí
          </Text>
        </View>
      )}

      {/* LISTA */}
      {!loading && userId && misCasos.length > 0 && (
<FlatList
  data={dataOrdenada}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <PacientesItem item={item} />}
  showsVerticalScrollIndicator={false}
/>
      )}
    </SafeAreaView>
  );
};

export default MisPublicaciones;

/* -----------------------------
   STYLES (salud mental)
----------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F4F6F9',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  empty: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});
