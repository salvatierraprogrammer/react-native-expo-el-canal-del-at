import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import { useNavigation } from '@react-navigation/native';

import PacientesItemMini from './PacientesItemMini';
import SkeletonCard from './SkeletonCard';
import NovedadesCard from './NovedadesCard';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 40) / 2;

export default function UltimosCasosHome() {
  const [casos, setCasos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchCasos = async () => {
      try {
        const q = query(
          collection(db, 'publicaciones'),
          orderBy('fechaCreacion', 'desc')
        );

        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        const urgentes = data.filter(c => c.estado === 'Urgente').slice(0, 2);
        const disponibles = data.filter(c => c.estado === 'Disponible').slice(0, 4);

        setCasos([...urgentes, ...disponibles]);
      } catch (e) {
        console.log('❌ Error cargando casos:', e);
      } finally {
        setLoading(false);
      }
    };

    fetchCasos();
  }, []);

  return (
    <View style={styles.container}>
      <NovedadesCard />

      <View style={styles.header}>
        <Text style={styles.title}>Últimos casos disponibles</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.link}>Ver todos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} width={CARD_WIDTH} />
            ))
          : casos.map(item => (
              <PacientesItemMini
                key={item.id}
                item={item}
                width={CARD_WIDTH}
              />
            ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 14,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1c1c1c',
  },
  link: {
    fontSize: 13,
    color: '#4b7bec',
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
});
