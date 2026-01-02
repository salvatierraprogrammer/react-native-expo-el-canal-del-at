import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import ModalAccesoRestringido from './ModalAccesoRestringido';

export default function PacientesItemMini({ item, width }) {
  const navigation = useNavigation();
  const [userRol, setUserRol] = useState(null);
  const [userId, setUserId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
      const id = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      setUserRol(rol);
      setUserId(id);
    };
    fetchUserData();
  }, []);

  const handlePress = () => {
    if (userRol === 'administrador' || userRol === 'empleado') {
      navigation.navigate('pacienteDetails', { item, itemDatosEmail: null });
    } else if (userRol === 'reclutador' && userId === item.userId) {
      navigation.navigate('pacienteDetails', { item, itemDatosEmail: null });
    } else {
      setModalVisible(true);
    }
  };

  const getBadgeColor = () => {
    switch (item.estado) {
      case 'Disponible': return '#2ecc71';
      case 'Urgente': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getBadgeText = () => {
    switch (item.estado) {
      case 'Disponible': return 'Disponible';
      case 'Urgente': return 'Urgente';
      default: return 'No disponible';
    }
  };

  return (
    <>
      <Pressable style={[styles.card, { width }]} onPress={handlePress}>
        <View style={styles.row}>
          <Image
            source={{ uri: item.photo || 'https://via.placeholder.com/100' }}
            style={styles.avatar}
          />
          <View style={styles.content}>
            <Text numberOfLines={1} style={styles.title}>{item.cliente}</Text>

            <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: getBadgeColor() }]}>
                <Text style={styles.badgeText}>{getBadgeText()}</Text>
              </View>
            </View>

            {item.diagnostico && <Text numberOfLines={1} style={styles.subtitle}>{item.diagnostico}</Text>}

            <View style={styles.zoneRow}>
              <MaterialCommunityIcons name="map-marker" size={14} color="#4b7bec" />
              <Text numberOfLines={1} style={styles.zone}>{item.localidad}</Text>
            </View>
          </View>
        </View>
      </Pressable>

      <ModalAccesoRestringido
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 14, padding: 10, elevation: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 54, height: 54, borderRadius: 27, marginRight: 10, backgroundColor: '#eee' },
  content: { flex: 1 },
  title: { fontWeight: '700', fontSize: 14, color: '#1c1c1c', maxWidth: '65%' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  subtitle: { fontSize: 12, color: '#666', marginTop: 2 },
  zoneRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  zone: { fontSize: 12, color: '#4b7bec', marginLeft: 4, fontWeight: '600', flexShrink: 1 },
  badgeRow: { marginTop: 4, alignSelf: 'flex-start' },
});
