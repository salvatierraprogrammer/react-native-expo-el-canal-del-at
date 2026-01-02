import React, { useEffect, useState } from 'react';
import { FlatList, View, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, onSnapshot } from 'firebase/firestore';

import PerfilesItemList from './PerfilesItemList';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { db } from '../firebaseConfg/firebase';

const ROLES_PERMITIDOS = ['administrador', 'reclutador', 'familiar'];
const ITEMS_POR_PAGINA = 5;

const PerfilesList = ({ route }) => {
  const navigation = useNavigation();
  const { item } = route.params;

  const [perfiles, setPerfiles] = useState([]);
  const [categoryPerfil, setCategoryPerfil] = useState([]);
  const [userRol, setUserRol] = useState('guest');
  const [visibleCount, setVisibleCount] = useState(ITEMS_POR_PAGINA);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE).then(rol => setUserRol(rol || 'guest'));
  }, []);

  useEffect(() => {
    navigation.setOptions({ title: item, headerTitleAlign: 'center' });
  }, [item]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'perfilLaboral'), snap => {
      setPerfiles(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  useEffect(() => {
    setCategoryPerfil(
      perfiles.filter(p => p.zona?.toLowerCase() === item.toLowerCase())
    );
    setVisibleCount(ITEMS_POR_PAGINA);
  }, [perfiles, item]);

  const esPremium = ROLES_PERMITIDOS.includes(userRol);
  const dataVisible = esPremium
    ? categoryPerfil.slice(0, visibleCount)
    : categoryPerfil.slice(0, ITEMS_POR_PAGINA);

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={dataVisible}
        keyExtractor={item => item.id}
        renderItem={({ item, index }) => (
          <PerfilesItemList
            item={item}
            index={index}
            limiteVisible={ITEMS_POR_PAGINA}
          />
        )}
        ListFooterComponent={
          esPremium && visibleCount < categoryPerfil.length ? (
            <TouchableOpacity
              onPress={() => setVisibleCount(v => v + ITEMS_POR_PAGINA)}
              style={{
                marginVertical: 20,
                alignSelf: 'center',
                paddingVertical: 10,
                paddingHorizontal: 24,
                backgroundColor: '#1976D2',
                borderRadius: 20,
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>Ver más</Text>
            </TouchableOpacity>
          ) : null
        }
      />
    </View>
  );
};

export default PerfilesList;
