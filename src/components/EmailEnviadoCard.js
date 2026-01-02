import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import AbrirCv from './AbrirCv';

const EmailEnviadoCard = ({ itemDatosEmail }) => {
  if (!itemDatosEmail) return null;

  const fechaEnvio = itemDatosEmail.fechaEnvio?.seconds
    ? new Date(itemDatosEmail.fechaEnvio.seconds * 1000).toLocaleString('es-AR')
    : '-';

  const estadoLeido = itemDatosEmail.estado === 'Leído';

  return (
    <View style={styles.card}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialIcons name="mark-email-read" size={26} color="#1976D2" />
          <Text style={styles.title}>Postulación enviada</Text>
        </View>

        <View
          style={[
            styles.badgeEstado,
            estadoLeido ? styles.leido : styles.enviado,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              estadoLeido && { color: '#00796B' },
            ]}
          >
            {itemDatosEmail.estado || 'Enviado'}
          </Text>
        </View>
      </View>

      {/* IDENTIDAD */}
      <View style={styles.identidad}>
        <Text style={styles.nombreCompleto}>
          {itemDatosEmail.nombre} {itemDatosEmail.apellido}
        </Text>

        <View style={styles.emailRow}>
          <MaterialIcons name="email" size={16} color="#555" />
          <Text style={styles.email}>{itemDatosEmail.email}</Text>
        </View>
      </View>

      {/* INFO */}
      <View style={styles.infoBlock}>
        <InfoRow label="Mensaje enviado" value={itemDatosEmail.descripcion} />
        <InfoRow label="Fecha de envío" value={fechaEnvio} />
      </View>

      {/* ACTION */}
      {itemDatosEmail.cvUrl && (
        <TouchableOpacity
          style={styles.cvButton}
          activeOpacity={0.85}
          onPress={() => AbrirCv(itemDatosEmail.cvUrl)}
        >
          <MaterialCommunityIcons
            name="file-pdf-box"
            size={22}
            color="#fff"
          />
          <Text style={styles.cvButtonText}>Ver CV enviado</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const InfoRow = ({ label, value }) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || '-'}</Text>
  </View>
);

export default EmailEnviadoCard;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginVertical: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },

  /* HEADER */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1976D2',
  },

  badgeEstado: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#ECEFF1',
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555',
  },
  leido: {
    backgroundColor: '#E0F2F1',
  },
  enviado: {
    backgroundColor: '#ECEFF1',
  },

  /* IDENTIDAD */
  identidad: {
    marginBottom: 14,
  },
  nombreCompleto: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222',
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  email: {
    fontSize: 14,
    color: '#555',
  },

  /* INFO */
  infoBlock: {
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    paddingTop: 12,
    gap: 10,
  },
  row: {
    gap: 2,
  },
  label: {
    fontSize: 13,
    color: '#777',
    fontWeight: '600',
  },
  value: {
    fontSize: 15,
    color: '#222',
  },

  /* BUTTON */
  cvButton: {
    marginTop: 20,
    backgroundColor: '#1976D2',
    paddingVertical: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cvButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});
