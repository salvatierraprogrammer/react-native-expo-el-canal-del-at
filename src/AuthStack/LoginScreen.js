import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { signInWithEmailAndPassword } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from '../firebaseConfg/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useDispatch } from 'react-redux';
import { setUser, setIdToken } from '../redux/slice/authSlice';
import COLORS from '../theme/colors';

import logo from '../../assets/logo.png';

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Completá todos los campos');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const user = cred.user;
      const idToken = await user.getIdToken();

      const userDoc = await getDoc(doc(db, 'usuarios', user.uid));
      if (!userDoc.exists()) {
        setError('Usuario no registrado');
        return;
      }

      const { userRol, nombre, apellido, email: userEmail, photo } =
        userDoc.data();

      await AsyncStorage.multiRemove([
        '@session',
        '@userRol',
        '@userId',
        '@userEmail',
        '@username',
        '@photo',
        '@idToken',
      ]);

      await AsyncStorage.multiSet([
        ['@session', 'user'],
        ['@userRol', userRol],
        ['@userId', user.uid],
        ['@userEmail', userEmail],
        ['@username', `${nombre} ${apellido}`],
        ['@photo', photo || ''],
        ['@idToken', idToken],
      ]);

      dispatch(setUser(userEmail));
      dispatch(setIdToken(idToken));

      console.log('✅ LOGIN OK:', userRol);
    } catch (err) {
      console.log('❌ ERROR LOGIN:', err);
      setError('Email o contraseña incorrectos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        {/* LOGO */}
        <Image source={logo} style={styles.logo} resizeMode="contain" />

        <Text style={styles.title}>El Canal del AT</Text>
        <Text style={styles.subtitle}>
          Acompañamiento • Salud Mental • Comunidad
        </Text>

        {/* EMAIL */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="email-outline"
            size={20}
            color={COLORS.icon}
            style={styles.icon}
          />
          <TextInput
            placeholder="Email"
            placeholderTextColor={COLORS.textMuted}
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={20}
            color={COLORS.icon}
            style={styles.icon}
          />
          <TextInput
            placeholder="Contraseña"
            placeholderTextColor={COLORS.textMuted}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* BOTÓN LOGIN */}
        <TouchableOpacity
          style={[styles.button, loading && { opacity: 0.7 }]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.textOnPrimary} />
          ) : (
            <Text style={styles.buttonText}>Ingresar</Text>
          )}
        </TouchableOpacity>

        {/* CREAR CUENTA */}
        <TouchableOpacity
          style={styles.linkContainer}
          onPress={() => navigation.navigate('CrearCuenta')}
        >
          <Text style={styles.linkText}>
            ¿No tenés cuenta?{' '}
            <Text style={styles.linkStrong}>Crear cuenta</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 26,
    elevation: 5,
  },

  logo: {
    width: 90,
    height: 90,
    alignSelf: 'center',
    marginBottom: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: COLORS.primaryDark,
  },

  subtitle: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginBottom: 25,
    fontSize: 13,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    backgroundColor: COLORS.inputBg,
  },

  icon: {
    marginRight: 8,
  },

  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: COLORS.textOnPrimary,
    fontSize: 16,
    fontWeight: '600',
  },

  errorText: {
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 14,
  },

  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },

  linkText: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },

  linkStrong: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});
