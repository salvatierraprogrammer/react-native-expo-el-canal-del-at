import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const ModalAccesoRestringido = ({
  visible,
  onClose,
  onUpgrade, // NUEVO
  title = 'Acceso exclusivo para reclutadores',
  message = 'Con una cuenta profesional podés contactar acompañantes verificados y ahorrar tiempo en la búsqueda.',
  primaryButtonText = 'Quiero acceder',
  secondaryButtonText = 'Más tarde',
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.message}>{message}</Text>

          {/* BENEFICIOS */}
          <View style={styles.benefits}>
            <Text style={styles.benefit}>✔ Ver perfiles completos</Text>
            <Text style={styles.benefit}>✔ Contacto directo</Text>
            <Text style={styles.benefit}>✔ Acompañantes verificados</Text>
          </View>

          {/* CTA */}
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={onUpgrade || onClose}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>
              {primaryButtonText}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onClose}
          >
            <Text style={styles.secondaryButtonText}>
              {secondaryButtonText}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ModalAccesoRestringido;
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    elevation: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    color: '#091c70ff',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 16,
    lineHeight: 22,
  },
  benefits: {
    marginBottom: 20,
  },
  benefit: {
    fontSize: 15,
    color: '#333',
    marginVertical: 4,
  },
  primaryButton: {
    backgroundColor: '#091c70ff',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  secondaryButton: {
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
});
