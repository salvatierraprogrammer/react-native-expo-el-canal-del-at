// src/components/CasosDisponibles.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import PacientesItem from './PacientesItem';

const PAGE_SIZE = 5;

const CasosDisponibles = () => {
  const [casos, setCasos] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'publicaciones'),
      orderBy('fechaCreacion', 'desc') // Trae los más recientes primero
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Filtrar solo los casos Urgente y Disponible
      const filtrados = data.filter((c) => c.estado === 'Urgente' || c.estado === 'Disponible');

      // Ordenar: primero Urgente, luego Disponible
      filtrados.sort((a, b) => {
        if (a.estado === b.estado) return 0;
        if (a.estado === 'Urgente') return -1;
        return 1;
      });

      setCasos(filtrados);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginVertical: 20 }} />;
  }

  if (casos.length === 0) {
    return (
      <Text style={styles.emptyText}>
        No hay casos disponibles por el momento
      </Text>
    );
  }

  const casosVisibles = casos.slice(0, visibleCount);
  const hayMas = visibleCount < casos.length;

  return (
    <View>
      <Text style={styles.title}>Casos disponibles</Text>

      <FlatList
        data={casosVisibles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PacientesItem item={item} />}
        scrollEnabled={false}
      />

      {hayMas && (
        <TouchableOpacity
          style={styles.verMasBtn}
          onPress={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
        >
          <Text style={styles.verMasText}>Ver más casos</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 10,
    color: '#1c1c1c',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginVertical: 20,
  },
  verMasBtn: {
    marginVertical: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  verMasText: {
    fontWeight: '600',
    color: '#333',
  },
});

export default CasosDisponibles;
