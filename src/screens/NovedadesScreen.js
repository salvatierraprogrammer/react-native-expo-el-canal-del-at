import React, { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc } from 'firebase/firestore';

import HomeHeaderBanner from '../components/HomeHeaderBanner';
import UltimosCasosHome from '../components/UltimosCasosHome';
import UltimosPostuladosHome from '../components/UltimosPostuladosHome';
import { novedadesData } from '../data/novedadesDatos';
import { db } from '../firebaseConfg/firebase';
import LoadingModal from '../components/LoadingModal';

export default function NovedadesScreen() {
  const navigation = useNavigation();
  const [userRol, setUserRol] = useState('guest');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserRole = async () => {
      const session = await AsyncStorage.getItem('@session');
      const userId = await AsyncStorage.getItem('@userId');

      if (session === 'guest' || !userId) {
        setUserRol('guest');
        return;
      }

      const snap = await getDoc(doc(db, 'usuarios', userId));
      if (snap.exists()) {
        setUserRol(snap.data().userRol || 'guest');
      }
    };

    loadUserRole();
  }, []);

  const tipoIcon = {
    AT: 'account-heart-outline',
    Curso: 'school-outline',
    Evento: 'calendar-star',
    Tip: 'lightbulb-on-outline',
  };
useEffect(() => {
  const loadUserRole = async () => {
    setLoading(true);

    const session = await AsyncStorage.getItem('@session');
    const userId = await AsyncStorage.getItem('@userId');

    if (session === 'guest' || !userId) {
      setUserRol('guest');
      setLoading(false);
      return;
    }

    const snap = await getDoc(doc(db, 'usuarios', userId));
    if (snap.exists()) {
      setUserRol(snap.data().userRol || 'guest');
    }

    setLoading(false);
  };

  loadUserRole();
}, []);

  /* ------------------------------------
     HEADER SEGÚN ROL
  ------------------------------------ */
  const renderHeader = () => (
    <>
    <LoadingModal
    visible={loading}
    text="Preparando tu espacio"
    subtext="Gracias por esperar"
  />
      <HomeHeaderBanner />

      {(userRol === 'empleado' ||
        userRol === 'guest' ||
        userRol === 'administrador') && <UltimosCasosHome />}

      {(userRol === 'reclutador' ||
        userRol === 'guest' ||
        userRol === 'administrador') && (
        <UltimosPostuladosHome />
      )}
    </>
  );

  return (
    <FlatList
      style={styles.container}
      data={novedadesData}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('DetalleNovedad', { item })
          }
          activeOpacity={0.85}
        >
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={styles.textContainer}>
              <View style={styles.headerRow}>
                <MaterialCommunityIcons
                  name={tipoIcon[item.tipo]}
                  size={22}
                  color="#32EE88"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.titulo}>{item.titulo}</Text>
              </View>

              <Text style={styles.descripcion}>
                {item.descripcion}
              </Text>
              <Text style={styles.fecha}>{item.fecha}</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

/* ------------------------------------
   Styles (salud mental friendly)
------------------------------------ */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: '100%',
    height: 160,
  },
  textContainer: {
    padding: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  titulo: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1c1c1c',
    flexShrink: 1,
  },
  descripcion: {
    fontSize: 14,
    color: '#5A5A5A',
    marginBottom: 6,
  },
  fecha: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});
