import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  getDoc,
  orderBy,
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { db, auth } from '../firebaseConfg/firebase';
import { STORAGE_KEYS } from '../constants/storageKeys';
import dayjs from '../constants/dayjsConfig';

export default function MisPostulacionesScreen() {
  const navigation = useNavigation();
  const [postulaciones, setPostulaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeFirestore;
    let unsubscribeAuth;

    unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      let userId = user?.uid;

      // 🔁 fallback AsyncStorage
      if (!userId) {
        userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      } else {
        await AsyncStorage.setItem(STORAGE_KEYS.USER_ID, userId);
      }

      if (!userId) {
        console.log('❌ Usuario no autenticado');
        setLoading(false);
        return;
      }

      // ⚠️ IMPORTANTE:
      // Si usás orderBy + where necesitás índice en Firestore
      const q = query(
        collection(db, 'mailEnviadosPostulado'),
        where('userIdUsers', '==', userId),
      
      );

      unsubscribeFirestore = onSnapshot(
        q,
        async (snapshot) => {
        const data = await Promise.all(
        snapshot.docs.map(async (docSnap) => {
          const emailData = {
            id: docSnap.id,
            ...docSnap.data(),
          };

          let publicacionData = {};
          if (emailData.userIdPublicacion) {
            const pubRef = doc(
              db,
              'publicaciones',
              emailData.userIdPublicacion
            );
            const pubSnap = await getDoc(pubRef);
            if (pubSnap.exists()) {
              publicacionData = pubSnap.data();
            }
          }

          return {
            ...emailData,
            publicacionData,
          };
        })
      );

      // 🔥 ordenar por fecha en JS
      data.sort(
        (a, b) =>
          (b.fechaEnvio?.seconds || 0) -
          (a.fechaEnvio?.seconds || 0)
      );




          setPostulaciones(data);
          setLoading(false);
        },
        (error) => {
          console.log('❌ Error Firestore:', error);
          setLoading(false);
        }
      );
    });

    return () => {
      if (unsubscribeFirestore) unsubscribeFirestore();
      if (unsubscribeAuth) unsubscribeAuth();
    };
  }, []);

  /* ---------------- STATES ---------------- */

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  if (postulaciones.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No tenés postulaciones enviadas.</Text>
      </View>
    );
  }

  /* ---------------- RENDER ---------------- */

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis postulaciones</Text>
        <Text style={styles.headerSubtitle}>
          Historial de postulaciones enviadas
        </Text>
      </View>

      <FlatList
        data={postulaciones}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <PostulacionCard
            item={item}
            onPress={() =>
              navigation.navigate('pacienteDetails', {
                item: item.publicacionData,
                itemDatosEmail: item,
              })
            }
          />
        )}
      />
    </View>
  );
}

/* ---------------- CARD ---------------- */

const PostulacionCard = ({ item, onPress }) => {
  const fecha = item.fechaEnvio?.toDate
    ? dayjs(item.fechaEnvio.toDate()).fromNow()
    : 'Fecha desconocida';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      {/* HEADER */}
      <View style={styles.cardHeader}>
        <View style={styles.titleRow}>
          <MaterialIcons name="business" size={22} color="#1976D2" />
          <Text style={styles.title} numberOfLines={1}>
            {item.NombreCliente || 'Cliente'}
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.estado || 'enviado'}
          </Text>
        </View>
      </View>

      {/* DESCRIPCIÓN */}
      {item.descripcion ? (
        <Text style={styles.desc} numberOfLines={2}>
          {item.descripcion}
        </Text>
      ) : null}

      {/* FOOTER */}
      <View style={styles.cardFooter}>
        <Text style={styles.footerText}>Postulado {fecha}</Text>
        <MaterialIcons name="chevron-right" size={22} color="#bbb" />
      </View>
    </TouchableOpacity>
  );
};

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
    paddingHorizontal: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingVertical: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    flexShrink: 1,
  },
  badge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1976D2',
  },
  desc: {
    fontSize: 14,
    color: '#444',
    marginTop: 10,
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  footerText: {
    fontSize: 12,
    color: '#777',
  },
});
