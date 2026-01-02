import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { STORAGE_KEYS } from '../constants/storageKeys';
import COLORS from '../theme/colors';

import logo from '../../assets/logo.png';

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const handleGuest = async () => {
    try {
      setLoading(true);

      await AsyncStorage.clear();

      await AsyncStorage.multiSet([
        [STORAGE_KEYS.SESSION, 'guest'],
        [STORAGE_KEYS.USER_ROLE, 'invitado'],
      ]);

      navigation.reset({
        index: 0,
        routes: [{ name: 'MainNav' }],
      });
    } catch (error) {
      console.log('❌ ERROR MODO INVITADO:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <Image source={logo} style={styles.logo} resizeMode="contain" />

      <Text style={styles.title}>Bienvenido</Text>

      <Text style={styles.subtitle}>
        Explorá la plataforma, conectá profesionales y familias
      </Text>

      {/* INVITADO */}
      <TouchableOpacity
        style={[styles.btnPrimary, loading && { opacity: 0.7 }]}
        onPress={handleGuest}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={COLORS.textOnPrimary} />
        ) : (
          <>
            <MaterialIcons
              name="person-outline"
              size={22}
              color={COLORS.textOnPrimary}
            />
            <Text style={styles.btnText}>Explorar como invitado</Text>
          </>
        )}
      </TouchableOpacity>

      {/* CREAR CUENTA */}
      <TouchableOpacity
        style={styles.btnSecondary}
        onPress={() => navigation.navigate('CrearCuenta')}
        disabled={loading}
      >
        <MaterialIcons
          name="person-add-alt-1"
          size={22}
          color={COLORS.primary}
        />
        <Text style={styles.btnTextSecondary}>Crear cuenta</Text>
      </TouchableOpacity>

      {/* LOGIN */}
      <TouchableOpacity
        style={styles.btnLink}
        onPress={() => navigation.navigate('Login')}
        disabled={loading}
      >
        <MaterialIcons
          name="login"
          size={20}
          color={COLORS.primary}
        />
        <Text style={styles.linkText}>Ya tengo una cuenta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: COLORS.background,
  },

  logo: {
    width: 110,
    height: 110,
    alignSelf: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },

  subtitle: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginBottom: 35,
    fontSize: 14,
    lineHeight: 20,
  },

  /* BOTÓN PRINCIPAL */
  btnPrimary: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },

  btnText: {
    color: COLORS.textOnPrimary,
    fontWeight: '600',
    fontSize: 15,
  },

  /* BOTÓN SECUNDARIO */
  btnSecondary: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    gap: 8,
    backgroundColor: COLORS.card,
  },

  btnTextSecondary: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 15,
  },

  /* LINK */
  btnLink: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  linkText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
