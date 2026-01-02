import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import PostulacionesItemPerfiles from './PostulacionesItemPerfiles';
import EmailEnviadoCard from './EmailEnviadoCard';
import PublicacionActions from './PublicacionActions';
import RenovarPublicacionModal from './RenovarPublicacionModal';

/* ----------------------------------
   Util: calcular tiempo restante
---------------------------------- */
const calcularTiempoRestante = (fechaVencimiento) => {
  if (!fechaVencimiento) return null;

  const ahora = new Date();
  const vence = fechaVencimiento.toDate
    ? fechaVencimiento.toDate()
    : new Date(fechaVencimiento);

  const diffMs = vence - ahora;

  if (diffMs <= 0) {
    return { texto: 'Publicación vencida', vencida: true };
  }

  const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diffMs / (1000 * 60)) % 60);

  const partes = [];
  if (dias > 0) partes.push(`${dias} día${dias > 1 ? 's' : ''}`);
  if (horas > 0) partes.push(`${horas} hora${horas > 1 ? 's' : ''}`);
  if (minutos > 0 && dias === 0) partes.push(`${minutos} min`);

  return { texto: `Vence en ${partes.join(', ')}`, vencida: false };
};

const PacientesDetailsItem = ({
  item,
  vencida,
  estado,
  formatFecha,
  userRol,
  userId,
  itemDatosEmail,
  onChangeEstado,
  onEliminar,
  onToggleActivo,
  diasRestantes,
}) => {
  const vieneDePostulaciones =
    itemDatosEmail && Object.keys(itemDatosEmail).length > 0;

  const [tiempoRestante, setTiempoRestante] = useState(null);

  /* 🔐 permisos */
  const esDueno = userRol === 'reclutador' && userId === item.userId;
  const puedeVerBotones = userRol === 'administrador' || esDueno;
  const [modalRenovarVisible, setModalRenovarVisible] = useState(false);

  /* 🔒 bloqueo real */
  const bloquearAcciones = vencida === true;

  /* ⏱ actualizar vencimiento */
  useEffect(() => {
    if (!item?.fechaVencimiento) return;

    const updateTiempo = () => {
      setTiempoRestante(calcularTiempoRestante(item.fechaVencimiento));
    };

    updateTiempo();
    const interval = setInterval(updateTiempo, 60000);

    return () => clearInterval(interval);
  }, [item?.fechaVencimiento]);

  const mostrarFecha = (fecha) => {
    if (!fecha) return '';
    return fecha.toDate
      ? fecha.toDate().toLocaleString('es-AR')
      : new Date(fecha).toLocaleString('es-AR');
  };

  return (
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

      <View style={styles.row}>
        <MaterialCommunityIcons name="calendar-clock" size={22} color="#555" />
        <Text style={styles.text}>Creación: {formatFecha()}</Text>
      </View>

      {diasRestantes > 0 && !vencida && (
        <View style={styles.row}>
          <MaterialCommunityIcons name="clock-alert" size={22} color="#FFA000" />
          <Text style={styles.text}>
            Vence en {diasRestantes} {diasRestantes === 1 ? 'día' : 'días'}
          </Text>
        </View>
      )}

      <View style={styles.row}>
        <MaterialCommunityIcons
          name="alert-circle"
          size={22}
          color={vencida ? '#C62828' : '#2E7D32'}
        />
        <Text style={styles.text}>Estado:</Text>

        <View
          style={[
            styles.estadoBadge,
            {
              backgroundColor: vencida
                ? '#C62828'
                : estado === 'Disponible'
                ? '#2ecc71'
                : estado === 'Urgente'
                ? '#e74c3c'
                : '#95a5a6',
            },
          ]}
        >
          <Text style={styles.estadoBadgeText}>
            {vencida ? 'Vencida' : estado}
          </Text>
        </View>
      </View>

      <Text style={styles.descripcion}>
        Detalles: {item.descripcion}
      </Text>

      {/* 🔒 POSTULACIONES */}
      {(userRol === 'administrador' || esDueno) && !vencida && (
        <PostulacionesItemPerfiles publicacionId={item.id} />
      )}

      {(userRol === 'administrador' || esDueno) && vencida && (
        <View style={styles.bloqueadoBox}>
          <MaterialCommunityIcons name="lock-alert" size={22} color="#C62828" />
          <Text style={styles.bloqueadoText}>
            Para ver Acompañantes, renová la publicación
          </Text>
        </View>
      )}

      {userRol === 'empleado' && vieneDePostulaciones && (
        <EmailEnviadoCard itemDatosEmail={itemDatosEmail} />
      )}

      {/* ⏰ vencimiento */}
      {item.fechaVencimiento && (esDueno || userRol === 'administrador') && (
        <View style={styles.vencimientoBox}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={16}
            color="#4b7bec"
          />
          <Text style={styles.vencimientoText}>
            Vence: {mostrarFecha(item.fechaVencimiento)}{' '}
            {tiempoRestante ? `(${tiempoRestante.texto})` : ''}
          </Text>
        </View>
      )}

      {/* 🔘 ACCIONES */}
      {puedeVerBotones && (
        <View style={styles.buttonGroup}>
          {bloquearAcciones ? (
           <TouchableOpacity
              style={styles.button}
              onPress={() => setModalRenovarVisible(true)}
            >
              <Text style={styles.buttonText}>Renovar Publicación</Text>
            </TouchableOpacity>
          ) : (
            <PublicacionActions
              item={item}
              onChangeEstado={onChangeEstado}
              onEliminar={onEliminar}
              onToggleActivo={onToggleActivo}
              disabled={false}
            />
          )}
        </View>
      )}
      <RenovarPublicacionModal
        visible={modalRenovarVisible}
        onClose={() => setModalRenovarVisible(false)}
        onConfirm={() => {
          onChangeEstado('Disponible');
          setModalRenovarVisible(false);
        }}
      />

    </View>
  );
};

const InfoRow = ({ icon, text }) => (
  <View style={styles.row}>
    <MaterialCommunityIcons name={icon} size={22} color="#555" />
    <Text style={styles.text}>{text}</Text>
  </View>
);

export default PacientesDetailsItem;

/* ----------------------------------
   styles
---------------------------------- */
const styles = StyleSheet.create({
  detailsContainer: { marginTop: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  text: { fontSize: 16, marginLeft: 8, color: '#555' },
  descripcion: { marginTop: 12, fontStyle: 'italic' },

  bloqueadoBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#fdecea',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bloqueadoText: {
    color: '#C62828',
    fontWeight: '600',
  },

  buttonGroup: { marginTop: 20 },
  button: {
    backgroundColor: '#1976D2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },

  estadoBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 6,
  },
  estadoBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },

  vencimientoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  vencimientoText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#4b7bec',
  },
});
