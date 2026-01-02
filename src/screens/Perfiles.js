import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../firebaseConfg/firebase';
import PerfilesItemList from '../components/PerfilesItemList';
import PerfilesAtItem from '../components/PerfilesAtItem';
import { zona } from '../data/zona';

const ROLES_PREMIUM = ['administrador', 'reclutador', 'familiar'];
const PERFILES_POR_PAGINA = 5;

const Perfiles = () => {
  const navigation = useNavigation();
  const [disponibles, setDisponibles] = useState([]);
  const [userRol, setUserRol] = useState('guest');
  const [visibleCount, setVisibleCount] = useState(PERFILES_POR_PAGINA);

  // Cargar rol de usuario desde AsyncStorage
  useEffect(() => {
    AsyncStorage.getItem('@userRol').then(rol => setUserRol(rol || 'guest'));
  }, []);

  // Firestore listener para perfiles disponibles
  useEffect(() => {
    const q = query(
      collection(db, 'perfilLaboral'),
      where('estado', '==', 'Disponible')
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDisponibles(data);
    });

    return () => unsubscribe();
  }, []);

  const esPremium = ROLES_PREMIUM.includes(userRol);

  // Datos visibles según rol y visibleCount
  const dataVisible = esPremium
    ? disponibles.slice(0, visibleCount)
    : disponibles.slice(0, PERFILES_POR_PAGINA);

  const Header = () => (
    <View>
      <Text style={styles.title}>Buscar Acompañante Terapéutico</Text>

      <Text style={styles.subTitle}>Zonas</Text>
      <FlatList
        data={zona}
        keyExtractor={item => item}
        numColumns={2}
        scrollEnabled={false}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        renderItem={({ item }) => (
          <PerfilesAtItem
            item={item}
            onPress={() => navigation.navigate('perfilesList', { item })}
          />
        )}
      />

      <Text style={styles.subTitle}>Acompañantes Disponibles</Text>
    </View>
  );

  return (
    <FlatList
      data={dataVisible}
      keyExtractor={item => item.id}
      ListHeaderComponent={Header}
      contentContainerStyle={styles.container}
      renderItem={({ item, index }) => (
        <PerfilesItemList
          item={item}
          index={index}
          limiteVisible={PERFILES_POR_PAGINA}
          rolesPermitidos={ROLES_PREMIUM}
        />
      )}
      ListFooterComponent={
        esPremium && visibleCount < disponibles.length ? (
          <TouchableOpacity
            style={styles.verMasButton}
            onPress={() => setVisibleCount(prev => prev + PERFILES_POR_PAGINA)}
          >
            <Text style={styles.verMasText}>Ver más</Text>
          </TouchableOpacity>
        ) : null
      }
    />
  );
};

export default Perfiles;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f6fa',
    paddingBottom: 30,
  },
  title: {
    textAlign: 'center',
    fontSize: 22,
    marginVertical: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  subTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 15,
    marginTop: 15,
    marginBottom: 8,
    color: '#333',
  },
  verMasButton: {
    marginVertical: 20,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 24,
    backgroundColor: '#1976D2',
    borderRadius: 20,
  },
  verMasText: {
    color: '#fff',
    fontWeight: '700',
  },
});
