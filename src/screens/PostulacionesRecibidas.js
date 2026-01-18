import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Image
} from 'react-native';
import { collection, query, where, onSnapshot, doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfg/firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onAuthStateChanged } from 'firebase/auth';
import { MaterialIcons } from '@expo/vector-icons';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { useNavigation } from '@react-navigation/native';
import AbrirCV from '../components/AbrirCv';

export default function PostulacionesRecibida() {
  const navigation = useNavigation();
  const [postulaciones, setPostulaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeFirestore = null;
    let unsubscribeAuth = null;

    unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      let userId = user?.uid;
      if (!userId) userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      else await AsyncStorage.setItem(STORAGE_KEYS.USER_ID, userId);

      if (!userId) {
        setLoading(false);
        return;
      }

      const q = query(collection(db, 'mailEnviadosPostulado'), where('userIdReclutador', '==', userId));

      unsubscribeFirestore = onSnapshot(q, async (snapshot) => {
        const data = await Promise.all(snapshot.docs.map(async (docSnap) => {
          const emailData = { id: docSnap.id, ...docSnap.data() };
          let publicacionData = {};
          if (emailData.userIdPublicacion) {
            const pubRef = doc(db, 'publicaciones', emailData.userIdPublicacion);
            const pubSnap = await getDoc(pubRef);
            publicacionData = pubSnap.exists() ? pubSnap.data() : {};
          }
          return { ...emailData, publicacionData };
        }));

        // Agrupar por numeroPaciente
        const grouped = data.reduce((acc, cv) => {
          if (!acc[cv.numeroPaciente]) {
            acc[cv.numeroPaciente] = { ...cv, cantidadCorreos: 0, fotoUrl: cv.publicacionData.photo || '' };
          }
          acc[cv.numeroPaciente].cantidadCorreos += 1;
          return acc;
        }, {});

        const ordenadas = Object.values(grouped).sort((a, b) => {
        const fechaA = a.fechaEnvio?.toMillis?.() || 0;
        const fechaB = b.fechaEnvio?.toMillis?.() || 0;
        return fechaB - fechaA; // 🔥 más nueva primero
      });

      setPostulaciones(ordenadas);
        setLoading(false);
      }, (err) => {
        console.log(err);
        setLoading(false);
      });
    });

    return () => {
      if (unsubscribeFirestore) unsubscribeFirestore();
      if (unsubscribeAuth) unsubscribeAuth();
    };
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#1976D2" /></View>;
  if (!postulaciones.length) return <View style={styles.center}><Text>No hay postulaciones recibidas.</Text></View>;

  return (
    <View style={styles.container}>
      
     <FlatList
  data={postulaciones}
  keyExtractor={(item) => item.numeroPaciente}
  renderItem={({ item }) => (
    <PostulacionCard
      item={item}
      onPress={() =>
        navigation.navigate('pacienteDetails', {
          item: {
            id: item.userIdPublicacion, // ✅ ID REAL
            ...item.publicacionData,
          },
          itemDatosEmail: item,
        })
      }
    />
  )}
/>

    </View>
  );

}

const PostulacionCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.row}>
      <Image source={{ uri: item.fotoUrl }} style={styles.image} />
      <Text style={styles.title}>{item.NombreCliente}</Text>
    </View>

    <View style={styles.footer}>
      <Text style={styles.estado}>{item.estado || 'Sin estado'}</Text>
      <Text style={styles.fecha}>{item.fechaEnvio?.toDate ? item.fechaEnvio.toDate().toLocaleDateString() : ''}</Text>
      <Text style={styles.cantidad}>Correos: {item.cantidadCorreos}</Text>
    </View>

    {item.cvUrl && (
      <TouchableOpacity style={styles.cvButton} onPress={() => AbrirCV(item.cvUrl)}>
        <MaterialIcons name="picture-as-pdf" size={20} color="#fff" />
        <Text style={styles.cvButtonText}>Ver CV</Text>
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#F2F6FA', padding: 15, borderRadius: 12, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  title: { fontSize: 16, fontWeight: '700' },
  image: { width: 60, height: 60, borderRadius: 30, marginRight: 10 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  estado: { color: '#1976D2', fontWeight: '700' },
  fecha: { color: '#777', fontSize: 12 },
  cantidad: { color: '#444', fontSize: 12 },
  cvButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1976D2', paddingVertical: 8, borderRadius: 8, marginTop: 10 },
  cvButtonText: { color: '#fff', fontWeight: '600', marginLeft: 6 },
});
