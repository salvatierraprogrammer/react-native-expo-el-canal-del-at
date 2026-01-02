import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import PerfilesItemList from '../components/PerfilesItemList';
import { db, auth } from '../firebaseConfg/firebase';
import { doc, getDoc } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ROLES_PERMITIDOS = ['administrador', 'reclutador','familiar'];
const LIMITE_VISIBLE = 3;

const PerfilesDisponiblesList = ({ data }) => {
  const [userRol, setUserRol] = useState('guest');
  const [loadingRol, setLoadingRol] = useState(true);

  useEffect(() => {
    const loadUserRol = async () => {
      try {
        const userId =
          auth.currentUser?.uid || (await AsyncStorage.getItem('@userId'));

        if (!userId) {
          setUserRol('guest');
          return;
        }

        const docRef = doc(db, 'usuarios', userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserRol(docSnap.data().userRol || 'empleado');
        } else {
          setUserRol('guest');
        }
      } catch (error) {
        console.log('Error cargando rol:', error);
        setUserRol('guest');
      } finally {
        setLoadingRol(false);
      }
    };

    loadUserRol();
  }, []);

  if (!data || data.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acompañantes Disponibles</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <PerfilesItemList
            item={item}
            index={index}
            userRol={userRol}
            loadingRol={loadingRol}
            limiteVisible={LIMITE_VISIBLE}
            rolesPermitidos={ROLES_PERMITIDOS}
          />
          
        )}
      />
    </View>
  );
};

export default PerfilesDisponiblesList;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
