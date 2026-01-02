import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  ScrollView,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfg/firebase';

import logo from '../../assets/logo.png';

const CrearCuentaScreen = ({ navigation }) => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userRol, setUserRol] = useState('empleado');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nombre || !apellido || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Completá todos los campos');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    try {
      setLoading(true);

      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      await setDoc(doc(db, 'usuarios', user.uid), {
        userId: user.uid,
        nombre,
        apellido,
        email,
        userRol,
        estado: 'activo',
        photo: '',
        createdAt: new Date(),
      });

      Alert.alert('Cuenta creada', 'Ya podés iniciar sesión');
      navigation.navigate('Login');
    } catch (error) {
      console.log('❌ Error registro:', error);

      if (error.code === 'auth/email-already-in-use') {
        Alert.alert('Error', 'El correo ya está en uso');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Error', 'Correo inválido');
      } else if (error.code === 'auth/weak-password') {
        Alert.alert('Error', 'Contraseña muy débil');
      } else {
        Alert.alert('Error', 'No se pudo crear la cuenta');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.card}>
          {/* LOGO */}
          <Image source={logo} style={styles.logo} resizeMode="contain" />

          <Text style={styles.title}>Crear cuenta</Text>
          <Text style={styles.subtitle}>
            Registrate para acceder a la plataforma
          </Text>

          {/* NOMBRE */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="account-outline" size={20} color="#6B5BD2" />
            <TextInput
              placeholder="Nombre"
              placeholderTextColor="#9CA3AF"
              value={nombre}
              onChangeText={setNombre}
              style={styles.input}
            />
          </View>

          {/* APELLIDO */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="account-outline" size={20} color="#6B5BD2" />
            <TextInput
              placeholder="Apellido"
              placeholderTextColor="#9CA3AF"
              value={apellido}
              onChangeText={setApellido}
              style={styles.input}
            />
          </View>

          {/* EMAIL */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="email-outline" size={20} color="#6B5BD2" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />
          </View>

          {/* PASSWORD */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="lock-outline" size={20} color="#6B5BD2" />
            <TextInput
              placeholder="Contraseña"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={styles.input}
            />
          </View>

          {/* CONFIRM PASSWORD */}
          <View style={styles.inputContainer}>
            <MaterialCommunityIcons name="lock-check-outline" size={20} color="#6B5BD2" />
            <TextInput
              placeholder="Confirmar contraseña"
              placeholderTextColor="#9CA3AF"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              style={styles.input}
            />
          </View>

          {/* ROL */}
          <View style={styles.pickerWrapper}>
            <MaterialCommunityIcons
              name="account-group-outline"
              size={20}
              color="#6B5BD2"
              style={{ marginRight: 6 }}
            />
            <Picker
              selectedValue={userRol}
              onValueChange={(value) => setUserRol(value)}
              style={styles.picker}
            >
              <Picker.Item label="Acompañante Terapéutico" value="empleado" />
              <Picker.Item label="Reclutador" value="reclutador" />
              <Picker.Item label="Familiar" value="familiar" />
            </Picker>
          </View>

          {/* BOTÓN */}
          <TouchableOpacity
            style={[styles.button, loading && { opacity: 0.7 }]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Registrarse</Text>
            )}
          </TouchableOpacity>

          {/* LOGIN */}
          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.linkText}>
              ¿Ya tenés cuenta?{' '}
              <Text style={styles.linkStrong}>Iniciar sesión</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default CrearCuentaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F3FB',
    padding: 20,
    marginTop:40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 26,
    elevation: 5,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: '#4C3FBF',
  },
  subtitle: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 22,
    fontSize: 13,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 14,
    backgroundColor: '#FAFAFF',
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: '#111827',
    marginLeft: 6,
  },
  pickerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 10,
    backgroundColor: '#FAFAFF',
  },
  picker: {
    flex: 1,
  },
  button: {
    backgroundColor: '#6B5BD2',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  linkContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#6B7280',
    fontSize: 14,
  },
  linkStrong: {
    color: '#6B5BD2',
    fontWeight: '600',
  },
});
