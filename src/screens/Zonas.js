import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../firebaseConfg/firebase';
import PacientesItem from '../components/PacientesItem';

const Zonas = ({ route }) => {
  const { item } = route.params; // zona seleccionada
  const [publicaciones, setPublicaciones] = useState([]);
  

  useEffect(() => {
    const q = query(
      collection(db, "publicaciones"),
      where("zona", "==", item)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPublicaciones(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <View>
      <FlatList
        data={publicaciones}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PacientesItem item={item} />}
      />
      
    </View>
  );
};

export default Zonas;

const styles = StyleSheet.create({});
