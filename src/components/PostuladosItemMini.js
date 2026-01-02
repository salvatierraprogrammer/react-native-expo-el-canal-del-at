import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import ModalAccesoRestringido from './ModalAccesoRestringido';

export default function PostuladosItemMini({ item, width }) {
  const navigation = useNavigation();
  const [userRol, setUserRol] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const fetchUserRole = async () => {
      const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
      setUserRol(rol);
    };
    fetchUserRole();
  }, []);

  const handlePress = () => {
    if (userRol === 'reclutador') {
      navigation.navigate('perfilesDetails', { item });
    } else {
      setModalVisible(true);
    }
  };

  const getBadgeColor = () => {
    switch (item.estado) {
      case 'Disponible': return '#3498db';
      case 'No Disponible': return '#e74c3c';
      case 'Consultar': return '#f1c40f';
      default: return '#95a5a6';
    }
  };

  const getBadgeText = () => item.estado || 'Sin estado';

  return (
    <>
      <Pressable style={[styles.card, { width }]} onPress={handlePress}>
        <View style={styles.row}>
          <Image
            source={{ uri: item.images || 'https://via.placeholder.com/100' }}
            style={styles.avatar}
          />
          <View style={styles.content}>
            <Text numberOfLines={1} style={styles.title}>{item.nombreCompleto}</Text>

            <View style={styles.badgeRow}>
              <View style={[styles.badge, { backgroundColor: getBadgeColor() }]}>
                <Text style={styles.badgeText}>{getBadgeText()}</Text>
              </View>
            </View>

            {item.formacion && <Text numberOfLines={1} style={styles.subtitle}>{item.formacion}</Text>}

            <View style={styles.zoneRow}>
              <MaterialCommunityIcons name="map-marker" size={14} color="#4b7bec" />
              <Text numberOfLines={1} style={styles.zone}>{item.localidad}</Text>
            </View>
          </View>
        </View>
      </Pressable>

      {/* Modal de acceso restringido */}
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
