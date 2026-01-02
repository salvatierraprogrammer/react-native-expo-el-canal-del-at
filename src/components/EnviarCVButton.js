import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  MaterialIcons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '../constants/storageKeys';
import PostulacionesItemPerfiles from './PostulacionesItemPerfiles';
import ModalVencida from './ModalVencida';
import EmailEnviadoCard from './EmailEnviadoCard';
import EnviarCVButton from './EnviarCVButton';

const DURACION_PUBLICACION_DIAS = 2;

const PacientesDetail = ({ route }) => {
  const { item, itemDatosEmail } = route.params;
  const navigation = useNavigation();

  const [estado, setEstado] = useState(item.estado || 'Disponible');
  const [vencida, setVencida] = useState(false);
  const [reciente, setReciente] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [userRol, setUserRol] = useState(null);

  useEffect(() => {
    navigation.setOptions({
      title: item.cliente || 'Detalle',
      headerTitleAlign: 'center',
    });

    validarFechas();
    cargarRol();
  }, []);

  /* ================= ROL ================= */

  const cargarRol = async () => {
    try {
      const rol = await AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE);
      setUserRol(rol);
    } catch (e) {
      console.log('Error obteniendo rol', e);
    }
  };

  /* ================= FECHAS ================= */

  const getFechaCreacion = () => {
    if (!item.fechaCreacion) return null;
    if (item.fechaCreacion?.seconds) {
      return new Date(item.fechaCreacion.seconds * 1000);
    }
    if (item.fechaCreacion instanceof Date) {
      return item.fechaCreacion;
    }
    return null;
  };

  const validarFechas = () => {
    const fechaCreacion = getFechaCreacion();
    if (!fechaCreacion) return;

    const ahora = new Date();
    const diffDias =
      (ahora - fechaCreacion) / (1000 * 60 * 60 * 24);

    if (diffDias >= DURACION_PUBLICACION_DIAS) {
      setEstado('Publicación vencida');
      setVencida(true);
      setShowModal(true);
    }

    if (diffDias < 1) {
      setReciente(true);
    }
  };

  const formatFecha = () => {
    const fecha = getFechaCreacion();
    return fecha
      ? fecha.toLocaleDateString('es-AR')
      : 'Sin fecha registrada';
  };

  /* ================= CONTACTO ================= */

  const handleContactar = () => {
    if (!item.telefono || vencida) return;
    const telefono = item.telefono.replace(/[^0-9]/g, '');
    const msg = `Hola, vi la publicación del paciente ${item.cliente}`;
    Linking.openURL(
      `https://wa.me/${telefono}?text=${encodeURIComponent(msg)}`
    );
  };

  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        {/* reclutador / admin */}
       {(userRol === 'reclutador' || userRol === 'administrador') && (
        <PostulacionesItemPerfiles publicacionId={item.id} />
      )}
        {/* IMAGEN */}
        <View style={styles.imageWrapper}>
          <Image
            resizeMode="cover"
            source={{
              uri:
                item.photo ||
                'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2WjS_hXJ9gKTPO0DP2wQa9ho1mxaq2aynxQ&s',
            }}
            style={styles.image}
          />
          <View style={styles.imageOverlay} />

          {reciente && (
            <View style={styles.badgeReciente}>
              <Text style={styles.badgeText}>
                PUBLICACIÓN RECIENTE
              </Text>
            </View>
          )}
        </View>

        {/* DETALLE */}
        <View style={styles.detailsContainer}>
          <Text style={styles.title}>{item.cliente}</Text>

          <InfoRow icon="identifier" text={`N° Paciente: ${item.paciente}`} />
          <InfoRow icon="account" text={`Género: ${item.sexo}`} />
          <InfoRow icon="calendar" text={`Edad: ${item.edad}`} />
          <InfoRow icon="medical-bag" text={`Diagnóstico: ${item.diagnostico}`} />
          <InfoRow icon="city" text={`Localidad: ${item.localidad}`} />
          <InfoRow icon="map-marker" text={`Zona: ${item.zona}`} />
          <InfoRow icon="phone" text={`Teléfono: ${item.telefono}`} />
          <InfoRow icon="email" text={`Email: ${item.email}`} />

          {/* ESTADO */}
          <View style={styles.row}>
            <MaterialCommunityIcons
              name="alert-circle"
              size={22}
              color={vencida ? '#C62828' : '#2E7D32'}
            />
            <Text
              style={[
                styles.text,
                vencida && styles.estadoVencido,
              ]}
            >
              Estado: {estado}
            </Text>
          </View>

          {/* FECHA */}
          <View style={styles.row}>
            <MaterialCommunityIcons
              name="calendar-clock"
              size={22}
              color="#555"
            />
            <Text style={styles.text}>
              Creación: {formatFecha()}
            </Text>
          </View>

          {/* DESCRIPCIÓN */}
          <Text style={styles.descripcion}>
            Detalles: {item.descripcion}
          </Text>

          {/* CV ENVIADO */}
          {itemDatosEmail && (
            <EmailEnviadoCard itemDatosEmail={itemDatosEmail} />
          )}
        </View>
      </ScrollView>

      {/* BOTONES */}
      {!vencida && (
        <View style={styles.buttonContainer}>
          {userRol === 'empleado' && !itemDatosEmail && (
            <EnviarCVButton publicacionId={item.id} />
          )}

          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContactar}
          >
            <MaterialIcons name="chat" size={22} color="#fff" />
            <Text style={styles.contactText}>Contactar</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* MODAL VENCIDA */}
      <ModalVencida
        visible={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};

/* ================= INFO ROW ================= */

const InfoRow = ({ icon, text }) => (
  <View style={styles.row}>
    <MaterialCommunityIcons name={icon} size={22} color="#555" />
    <Text style={styles.text}>{text}</Text>
  </View>
);

export default PacientesDetail;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    paddingBottom: 120,
  },
  imageWrapper: {
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  badgeReciente: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: '#2E7D32',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailsContainer: {
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginLeft: 8,
    color: '#555',
  },
  estadoVencido: {
    color: '#C62828',
    fontWeight: 'bold',
  },
  descripcion: {
    marginTop: 12,
    fontStyle: 'italic',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 15,
    backgroundColor: '#fff',
  },
  contactButton: {
    backgroundColor: '#1976D2',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  contactText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
  },
});
