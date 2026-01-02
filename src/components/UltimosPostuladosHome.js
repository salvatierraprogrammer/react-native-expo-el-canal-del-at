import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import PostuladosItemMini from './PostuladosItemMini';
import LoadingModal from './LoadingModal';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 40) / 2;

export default function UltimosPostuladosHome() {
  const [postulados, setPostulados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostulados = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'perfilLaboral'));
        let data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Orden descendente por ID para simular últimos agregados
        data.sort((a, b) => b.id.localeCompare(a.id));

        // Tomar solo los 4 primeros
        data = data.slice(0, 4);

        setPostulados(data);
      } catch (error) {
        console.log('❌ Error cargando perfiles laborales:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPostulados();
  }, []);

 if (loading) {
  return (
    <View style={styles.loadingContainer}>
      <LoadingModal/>
    </View>
  );
}


  if (!postulados.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Últimos postulados</Text>
      <View style={styles.grid}>
        {postulados.map(item => (
          <PostuladosItemMini key={item.id} item={item} width={CARD_WIDTH} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  loadingContainer: { marginVertical: 24, alignItems: 'center' },
  title: { fontSize: 19, fontWeight: '700', color: '#1c1c1c', marginHorizontal: 14, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 14 },
});
