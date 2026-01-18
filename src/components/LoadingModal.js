import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';

import logo from '../../assets/logo.png';

export default function LoadingModal({
  visible,
  text = 'Cargando información…',
  subtext = 'Esto puede tardar unos segundos',
}) {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          
          {/* LOGO */}
          <Image
            source={logo}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Spinner */}
          <ActivityIndicator
            size="large"
            color="#32EE88"
            style={{ marginBottom: 16 }}
          />

          {/* Textos */}
          <Text style={styles.title}>{text}</Text>
          <Text style={styles.subtitle}>{subtext}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  logo: {
    width: 70,
    height: 70,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1c1c',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
  },
});
