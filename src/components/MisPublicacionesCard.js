import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { db } from '../firebaseConfg/firebase';
import PacientesItem from './PacientesItem';

/* ----------------------------------
   Estados + iconos
---------------------------------- */
const ESTADOS = [
  { key: 'Todos', icon: 'format-list-bulleted' },
  { key: 'Urgente', icon: 'alert-circle' },
  { key: 'Disponible', icon: 'check-circle-outline' },
  { key: 'Activo', icon: 'play-circle-outline' },
  { key: 'Desactivado', icon: 'pause-circle-outline' },
  { key: 'Publicación vencida', icon: 'clock-alert-outline' },
];

const MisPublicacionesCard = () => {
  const [casos, setCasos] = useState([]);
  const [estado, setEstado] = useState('Todos');
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ----------------------------------
     Obtener userId
  ---------------------------------- */
  useEffect(() => {
    const loadUser = async () => {
      const id = await AsyncStorage.getItem('@userId');
      setUserId(id);
    };
    loadUser();
  }, []);

  /* ----------------------------------
     Cargar publicaciones
  ---------------------------------- */
  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const cargar = async () => {
      try {
        setLoading(true);

        const ref = collection(db, 'publicaciones');

        const q =
          estado === 'Todos'
            ? query(ref, where('userId', '==', userId))
            : query(
                ref,
                where('userId', '==', userId),
                where('estado', '==', estado)
              );

        const snap = await getDocs(q);
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCasos(data);
      } catch (error) {
        console.log('❌ Error cargando publicaciones:', error);
        setCasos([]);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [userId, estado]);

  /* ----------------------------------
     UI
  ---------------------------------- */
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Mis publicaciones</Text>

      {/* FILTROS */}
      <View style={styles.filtersWrapper}>
  <FlatList
    data={ESTADOS}
    horizontal
    keyExtractor={(item) => item.key}
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.filters}
    renderItem={({ item }) => {
      const active = estado === item.key;

      return (
        <TouchableOpacity
          style={[styles.filterBtn, active && styles.filterActive]}
          onPress={() => setEstado(item.key)}
          activeOpacity={0.85}
        >
          <MaterialCommunityIcons
            name={item.icon}
            size={16}
            color={active ? '#fff' : '#555'}
            style={{ marginRight: 6 }}
          />
          <Text
            style={[
              styles.filterText,
              active && styles.filterTextActive,
            ]}
          >
            {item.key}
          </Text>
        </TouchableOpacity>
      );
    }}
  />

  {/* INDICADOR VISUAL */}
  <View style={styles.scrollHint}>
    <MaterialCommunityIcons
      name="chevron-right"
      size={22}
      color="#9CA3AF"
    />
  </View>
</View>


      {/* LOADING */}
      {loading && (
        <ActivityIndicator size="small" style={{ marginVertical: 16 }} />
      )}

      {/* VACÍO */}
      {!loading && casos.length === 0 && (
        <Text style={styles.empty}>
          No hay publicaciones para este filtro
        </Text>
      )}

      {/* LISTA */}
      {!loading && casos.length > 0 && (
        <FlatList
          data={casos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PacientesItem item={item} />}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default MisPublicacionesCard;

/* ----------------------------------
   STYLES (reclutador / profesional)
---------------------------------- */
const styles = StyleSheet.create({
  card: {
    marginTop: 10,
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1F2937',
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
filterBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: 6,
  paddingHorizontal: 12,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: '#D1D5DB',
  marginRight: 8,
  backgroundColor: '#fff',
},

  filtersWrapper: {
  position: 'relative',
  marginBottom: 12,
},

filters: {
  paddingRight: 30, // espacio para el indicador
},

scrollHint: {
  position: 'absolute',
  right: 0,
  top: 0,
  bottom: 0,
  justifyContent: 'center',
  paddingLeft: 6,
  backgroundColor: 'linear-gradient', // visualmente tapa el final
},

  filterActive: {
    backgroundColor: '#1976D2',
    borderColor: '#1976D2',
  },
  filterText: {
    fontSize: 13,
    color: '#374151',
  },
  filterTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  empty: {
    textAlign: 'center',
    color: '#6B7280',
    marginVertical: 20,
    fontSize: 14,
  },
});
