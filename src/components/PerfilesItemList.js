import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

import ModalAccesoRestringido from './ModalAccesoRestringido';
import { STORAGE_KEYS } from '../constants/storageKeys';

const ROLES_PERMITIDOS = ['administrador', 'reclutador', 'familiar'];

const PerfilesItemList = ({ item, index, limiteVisible = 5 }) => {
  const navigation = useNavigation();
  const [userRol, setUserRol] = useState('guest');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const loadRol = async () => {
      try {
        const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
        setUserRol(rol || 'guest');
      } catch (error) {
        setUserRol('guest');
      }
    };
    loadRol();
  }, []);

  const estaBloqueada =
    index >= limiteVisible && !ROLES_PERMITIDOS.includes(userRol);

  const handlePress = () => {
    if (estaBloqueada || !ROLES_PERMITIDOS.includes(userRol)) {
      setShowModal(true);
      return;
    }

    navigation.navigate('perfilesDetails', { item });
  };

  const imageUrl =
    item?.images ||
    'https://cdn-icons-png.flaticon.com/512/4140/4140048.png';

  const disponible = item?.estado === 'Disponible';

  return (
    <>
      <TouchableOpacity
        style={[styles.card, estaBloqueada && styles.cardDisabled]}
        activeOpacity={0.9}
        onPress={handlePress}
      >
        {/* AVATAR */}
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: imageUrl }} style={styles.avatar} />
        </View>

        {/* INFO */}
        <View style={styles.info}>
          <View style={styles.headerRow}>
            <Text style={styles.name} numberOfLines={1}>
              {item?.nombreCompleto || 'Sin nombre'}
            </Text>

            <View
              style={[
                styles.statusBadge,
                disponible
                  ? styles.statusDisponible
                  : styles.statusConsultar,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  disponible
                    ? styles.textDisponible
                    : styles.textConsultar,
                ]}
              >
                {item?.estado || '—'}
              </Text>
            </View>
          </View>

          <Text style={styles.role} numberOfLines={1}>
            {item?.formacion || 'Formación no especificada'}
          </Text>

          <View style={styles.locationRow}>
            <MaterialIcons name="location-on" size={14} color="#6B7280" />
            <Text style={styles.locationText}>
              {item?.localidad || '—'}
            </Text>
          </View>
        </View>

        {/* BLOQUEO VISUAL */}
        {estaBloqueada && (
          <View style={styles.lockedOverlay}>
            <MaterialIcons name="lock-outline" size={28} color="#111827" />
            <Text style={styles.lockedText}>
              Acceso exclusivo para usuarios autorizados
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* MODAL */}
      <ModalAccesoRestringido
        visible={showModal}
        onClose={() => setShowModal(false)}
        message="Este perfil completo está disponible únicamente para reclutadores, familiares y administradores."
      />
    </>
  );
};

export default PerfilesItemList;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 18,
    marginVertical: 8,
    marginHorizontal: 14,
    alignItems: 'center',

    // Android
    elevation: 3,

    // iOS
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  cardDisabled: {
    opacity: 0.7,
  },

  avatarWrapper: {
    padding: 2,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: 14,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F3F4F6',
  },

  info: {
    flex: 1,
  },

  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 8,
  },

  role: {
    fontSize: 13.5,
    color: '#6B7280',
    marginTop: 4,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  locationText: {
    fontSize: 12.5,
    color: '#6B7280',
    marginLeft: 4,
  },

  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
  },

  statusDisponible: {
    backgroundColor: '#DCFCE7',
  },

  textDisponible: {
    color: '#166534',
  },

  statusConsultar: {
    backgroundColor: '#FEF3C7',
  },

  textConsultar: {
    color: '#92400E',
  },

  lockedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  lockedText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
    marginTop: 6,
    textAlign: 'center',
  },
});
