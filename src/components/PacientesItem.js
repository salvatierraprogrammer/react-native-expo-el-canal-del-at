import React, { useState, useEffect } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import ModalAccesoRestringido from './ModalAccesoRestringido';

/* ----------------------------------
   Util: calcular tiempo restante detallado
---------------------------------- */
const calcularTiempoRestante = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;
  const ahora = new Date();
  const vence = fechaVencimiento.toDate
    ? fechaVencimiento.toDate()
    : new Date(fechaVencimiento);
  const diffMs = vence - ahora;
  if (diffMs <= 0) return { texto: 'Publicación vencida', color: '#e74c3c' };
  const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diffMs / (1000 * 60)) % 60);
  const partes = [];
  if (dias > 0) partes.push(`${dias} día${dias > 1 ? 's' : ''}`);
  if (horas > 0) partes.push(`${horas} hora${horas > 1 ? 's' : ''}`);
  if (minutos > 0 && dias === 0) partes.push(`${minutos} min`);
  return { texto: `Vence en ${partes.join(', ')}`, color: '#e67e22' };
};


const PacientesItem = ({ item }) => {
  const navigation = useNavigation();
  const [visto] = useState(Math.floor(Math.random() * 50) + 1);
  const [userRol, setUserRol] = useState(null);
  const [userId, setUserId] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [tiempoRestante, setTiempoRestante] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
      const id = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);
      setUserRol(rol);
      setUserId(id);
    };
    fetchUserData();
  }, []);

  const esDueno = userRol === 'reclutador' && userId === item.userId;

  useEffect(() => {
    if (!item?.fechaVencimiento || !esDueno) return;
    const updateTiempo = () => {
      setTiempoRestante(calcularTiempoRestante(item.fechaVencimiento));
    };
    updateTiempo();
    const interval = setInterval(updateTiempo, 60000);
    return () => clearInterval(interval);
  }, [item, esDueno]);

  const handlePress = () => {
    if (userRol === 'administrador' || userRol === 'empleado' || esDueno) {
      navigation.navigate('pacienteDetails', { item });
    } else {
      setModalVisible(true);
    }
  };

  const mostrarFecha = (fecha) => {
    if (!fecha) return '';
    return fecha.toDate
      ? fecha.toDate().toLocaleString('es-AR')
      : new Date(fecha).toLocaleString('es-AR');
  };
  

  return (
    <>
      <Pressable style={styles.card} onPress={handlePress}>
        {/* HEADER */}
        <View style={styles.header}>
          <Image source={{ uri: item.photo }} style={styles.avatar} />
          <View style={styles.headerText}>
            <Text style={styles.title} numberOfLines={1}>{item.cliente}</Text>
            <View style={styles.location}>
              <MaterialCommunityIcons name="map-marker" size={14} color="#777" />
              <Text style={styles.locationText} numberOfLines={1}>
                {item.zona} · {item.localidad}
              </Text>
            </View>
          </View>
        </View>

        {/* DATOS DEL PACIENTE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datos del paciente</Text>
          <View style={styles.infoRow}>
            <MaterialIcons name="person" size={16} color="#777" />
            <Text style={styles.infoText}>
              {item.edad || '-'} años · {item.sexo || '-'}
            </Text>
          </View>
          {item.diagnostico && (
            <View style={styles.diagnosticoBox}>
              <MaterialIcons name="healing" size={15} color="#666" />
              <Text style={styles.diagnosticoText} numberOfLines={2}>{item.diagnostico}</Text>
            </View>
          )}
        </View>

        {/* REQUERIMIENTO AT */}
        <View style={styles.preferenciaBox}>
          <Text style={styles.sectionTitle}>Requerimiento de Acompañante Terapéutico</Text>
          <View style={styles.preferenciaRow}>
            <MaterialIcons name="female" size={16} color="#555" />
            <Text style={styles.preferenciaText}>{item.generoAt || 'Sin preferencia'}</Text>
          </View>
          <View style={styles.preferenciaRow}>
            <MaterialIcons name="schedule" size={16} color="#4b7bec" />
            <Text style={styles.preferenciaText} numberOfLines={2}>{item.descripcion || '-'}</Text>
          </View>
        </View>

        {/* VENCIMIENTO (solo dueño y si existe) */}
        {item.fechaVencimiento && esDueno && (
          <View style={styles.vencimientoBox}>
            <MaterialCommunityIcons name="clock-outline" size={16} color="#4b7bec" />
            <Text style={styles.vencimientoText}>
              Tu publicación vence:  {mostrarFecha(item.fechaVencimiento)} {tiempoRestante ? `(${tiempoRestante.texto})` : ''}
            </Text>
          </View>
        )}

        {/* FOOTER */}
        <View style={styles.footer}>
          <View style={styles.estadoRow}>
            <MaterialIcons
              name={item.estado === 'Disponible' ? 'check-circle' : 'cancel'}
              size={16}
              color={item.estado === 'Disponible' ? '#2ecc71' : '#e74c3c'}
            />
            <Text style={[styles.estadoText, { color: item.estado === 'Disponible' ? '#2ecc71' : '#e74c3c' }]}>
              {item.estado || '-'}
            </Text>
          </View>

          <View style={styles.viewsRow}>
            <MaterialIcons name="visibility" size={14} color="#999" />
            <Text style={styles.viewsText}>{visto} vistos</Text>
          </View>
        </View>
      </Pressable>

      {/* MODAL ACCESO */}
      <ModalAccesoRestringido visible={modalVisible} onClose={() => setModalVisible(false)} />
    </>
  );
};

export default PacientesItem;

// Mantener estilos igual que tu código


/* ----------------------------------
   STYLES
---------------------------------- */
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 8,
    elevation: 3,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 52, height: 52, borderRadius: 26, marginRight: 10 },
  title: { fontSize: 16, fontWeight: '700', color: '#1c1c1c' },
  location: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  locationText: { fontSize: 12.5, color: '#777', marginLeft: 4 },
  section: { marginBottom: 8 },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: '#333', marginBottom: 4 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  infoText: { fontSize: 13, color: '#444', marginLeft: 6 },
  diagnosticoBox: { flexDirection: 'row', alignItems: 'center', marginTop: 6, padding: 6, backgroundColor: '#f4f6f9', borderRadius: 8 },
  diagnosticoText: { fontSize: 12.5, color: '#555', marginLeft: 6 },
  preferenciaBox: { padding: 8, backgroundColor: '#f8f9fb', borderRadius: 10, marginBottom: 8 },
  preferenciaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  preferenciaText: { marginLeft: 6, fontSize: 12.5, color: '#555' },
  vencimientoBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, backgroundColor: '#f9fafb', alignSelf: 'flex-start' },
  vencimientoText: { marginLeft: 6, fontSize: 12.5, fontWeight: '600', color: '#4b7bec' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  estadoRow: { flexDirection: 'row', alignItems: 'center' },
  estadoText: { marginLeft: 4, fontSize: 12.5, fontWeight: '600' },
  viewsRow: { flexDirection: 'row', alignItems: 'center' },
  viewsText: { marginLeft: 4, fontSize: 11.5, color: '#999' },
});
