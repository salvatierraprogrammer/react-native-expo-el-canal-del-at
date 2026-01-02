import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';

export default function MiPerfilLaboralScreen() {
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  const Divider = () => <View style={styles.divider} />;

  const loadPerfil = async () => {
    try {
      setLoading(true);

      const userId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      const role = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);

      // 🚫 Invitado
      if (!userId || role === 'invitado') {
        setPerfil(null);
        return;
      }

      const ref = doc(db, 'perfilLaboral', userId);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setPerfil(snap.data());
      } else {
        setPerfil(null);
      }
    } catch (e) {
      console.log('❌ Error cargando perfil:', e);
      Alert.alert('Error', 'No se pudo cargar el perfil');
    } finally {
      setLoading(false);
    }
  };

  // 🔄 Se refresca al volver de Crear / Editar
  useFocusEffect(
    useCallback(() => {
      loadPerfil();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  // 🆕 NO EXISTE PERFIL → CREAR
  if (!perfil) {
    return (
      <View style={styles.center}>
        <MaterialIcons name="assignment-ind" size={60} color="#1976D2" />
        <Text style={styles.emptyTitle}>
          No tenés un perfil laboral creado
        </Text>
        <Text style={styles.emptyText}>
          Creá tu perfil para postularte a trabajos
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('CrearPerfilLaboral')}
        >
          <MaterialIcons name="add-circle-outline" size={22} color="#fff" />
          <Text style={styles.primaryButtonText}>
            Crear perfil laboral
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ✅ PERFIL EXISTE → MOSTRAR
  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image
            source={{
              uri:
                perfil.images ||
                'https://cdn-icons-png.flaticon.com/512/149/149071.png',
            }}
            style={styles.image}
          />
          <Text style={styles.name}>{perfil.nombreCompleto}</Text>
          <Text style={styles.email}>{perfil.email}</Text>
        </View>

        {/* CARD */}
        <View style={styles.card}>
          <Info label="Sobre mí" icon="person" value={perfil.sobreMi} />
          <Divider />
          <Info label="Experiencia" icon="work" value={perfil.experiencia} />
          <Divider />
          <Info label="Formación" icon="school" value={perfil.formacion} />
          <Divider />
          <Info label="Estado" icon="verified" value={perfil.estado} />
          <Divider />
          <Info label="Zona" icon="location-on" value={perfil.zona} />
          <Divider />
          <Info label="Localidad" icon="location-city" value={perfil.localidad} />
          <Divider />
          <Info
            label="Preferencias laborales"
            icon="map"
            value={perfil.preferenciaLaboral}
          />
          <Divider />
          <Info label="Teléfono" icon="phone" value={perfil.telefono} />
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('EditarPerfilLaboral')}
        >
          <MaterialIcons name="edit" size={22} color="#fff" />
          <Text style={styles.primaryButtonText}>
            Editar perfil laboral
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

/* 🔹 Info row */
const Info = ({ label, value, icon }) => (
  <View style={styles.row}>
    <MaterialIcons
      name={icon}
      size={22}
      color="#1976D2"
      style={styles.rowIcon}
    />
    <View style={styles.rowContent}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value || '—'}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f4f8',
    paddingBottom: 140,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 10,
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
    marginVertical: 10,
  },
  header: {
    backgroundColor: '#0a3d62',
    paddingVertical: 35,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 25,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },
  email: {
    fontSize: 14,
    color: '#dcdde1',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    elevation: 4,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  rowIcon: {
    marginRight: 14,
    marginTop: 2,
  },
  rowContent: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    color: '#777',
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 6,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#1976D2',
    paddingVertical: 15,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
