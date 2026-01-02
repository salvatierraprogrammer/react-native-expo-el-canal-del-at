import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc,
} from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AbrirCV from './AbrirCv';
import OpcionesPostulacion from './OpcionesPostulacion';

export default function PostulacionesItemPerfiles({ publicacionId }) {
  const [loading, setLoading] = useState(true);
  const [perfiles, setPerfiles] = useState([]);

  useEffect(() => {
    if (!publicacionId) return;

    const q = query(
      collection(db, 'mailEnviadosPostulado'),
      where('userIdPublicacion', '==', publicacionId)
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const data = await Promise.all(
        snapshot.docs.map(async (docSnap) => {
          const postulado = docSnap.data();
          let perfil = {};
          if (postulado.userIdUsers) {
            const perfilRef = doc(db, 'perfilLaboral', postulado.userIdUsers);
            const perfilSnap = await getDoc(perfilRef);
            if (perfilSnap.exists()) {
              perfil = perfilSnap.data();
            }
          }
          return {
            id: docSnap.id,
            ...postulado,
            perfil,
          };
        })
      );
      setPerfiles(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [publicacionId]);

  if (loading) return <ActivityIndicator size="large" color="#1976D2" />;

  if (!perfiles.length)
    return (
      <Text style={styles.empty}>
        No hay postulaciones para esta publicación
      </Text>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Postulaciones recibidas</Text>
      <FlatList
        data={perfiles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PerfilCard item={item} />}
        scrollEnabled={false}
      />

    </View>
  );
}

/* ================= CARD ================= */

const PerfilCard = ({ item }) => {
  const navigation = useNavigation();
  const perfil = item.perfil || {};

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate('perfilesDetails', { item: perfil })
      }
    >
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Image
          source={{
            uri:
              perfil.images ||
              'https://cdn-icons-png.flaticon.com/512/149/149071.png',
          }}
          style={styles.image}
        />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.name}>{perfil.nombreCompleto}</Text>
          <Text style={styles.zone}>{perfil.zona}</Text>
               <OpcionesPostulacion 
                item={item} 
                onUpdate={() => {
                  // Volver a recargar la lista si querés
                }} 
              />
        </View>
      </View>
      {/* DETALLES */}
       <InfoRow
          icon={<MaterialCommunityIcons name="map-marker" size={16} color="#555" />}
          label={perfil.localidad || '-'}
        />
      <View style={styles.details}>
        <InfoRow
          icon={<MaterialCommunityIcons name="briefcase" size={16} color="#555" />}
          label={perfil.experiencia || '-'}
        />
       
      
      </View>

      {/* BOTÓN CV */}
      {item.cvUrl && (
        <TouchableOpacity
          style={styles.cvButton}
          activeOpacity={0.85}
          onPress={() => AbrirCV(item.cvUrl)}
        >
          <MaterialIcons name="picture-as-pdf" size={18} color="#fff" />
          <Text style={styles.cvText}>Ver CV</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

/* ================= COMPONENTE INFO ROW ================= */
const InfoRow = ({ icon, label }) => (
  <View style={styles.infoRow}>
    {icon}
    <Text style={styles.infoText}>{label}</Text>
  </View>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { marginTop: 20 },

  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    color: '#1976D2',
  },

  empty: {
    textAlign: 'center',
    color: '#777',
    marginTop: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  image: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },

  zone: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },

  details: { marginTop: 8 },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },

  infoText: {
    fontSize: 14,
    color: '#444',
  },

  cvButton: {
    marginTop: 12,
    backgroundColor: '#1976D2',
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  cvText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});
