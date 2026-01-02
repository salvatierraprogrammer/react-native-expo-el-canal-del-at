import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PLANES from '../data/planes';

const PlanesScreen = () => {
  const navigation = useNavigation();
  const planOro = PLANES.reclutador_pro_oro;

  const handleContratar = () => {
    // ACÁ luego conectás Mercado Pago / WhatsApp / Checkout
    console.log('Contratar plan:', planOro.id);

    // Ejemplo:
    // navigation.navigate('Checkout', { planId: planOro.id });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Elegí tu plan</Text>

      {/* CARD PLAN ORO */}
      <View style={styles.cardOro}>
        <Text style={styles.badge}>PRO ORO</Text>

        <Text style={styles.title}>{planOro.nombre}</Text>

        <Text style={styles.price}>
          ${planOro.precio.toLocaleString()} ARS / mes
        </Text>

        <Text style={styles.description}>
          {planOro.descripcion}
        </Text>

        <View style={styles.benefits}>
          {planOro.beneficios.map((beneficio, index) => (
            <Text key={index} style={styles.benefit}>
              ✔ {beneficio}
            </Text>
          ))}
        </View>

        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={handleContratar}
          activeOpacity={0.85}
        >
          <Text style={styles.buttonText}>
            Contratar PRO ORO
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonSecondaryText}>
            Volver
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default PlanesScreen;
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f6fa',
    flexGrow: 1,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#091c70ff',
  },
  cardOro: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    elevation: 6,
    borderWidth: 2,
    borderColor: '#d4af37', // oro
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: '#d4af37',
    color: '#000',
    fontWeight: '800',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 10,
    overflow: 'hidden',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    color: '#091c70ff',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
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
    marginVertical: 4,
    color: '#333',
  },
  buttonPrimary: {
    backgroundColor: '#091c70ff',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  buttonSecondary: {
    paddingVertical: 10,
  },
  buttonSecondaryText: {
    color: '#666',
    textAlign: 'center',
    fontSize: 14,
  },
});
