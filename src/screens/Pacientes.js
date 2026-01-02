import { StyleSheet, Text, View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import ZonaItem from '../components/ZonaItem';
import { zona } from '../data/zona';
import { paciente } from '../data/paciente';

import firebase from '../firebaseConfg/firebase';
import NovedadesScreen from './NovedadesScreen';

const Pacientes = ({item}) => {
 
   
    useEffect(() => {
        // setCategoryZona(productsFilterByCategory);
        const categoryPacientents = paciente.filter((el)=> el.zona === zona);
       
    }, []);
    
  return (
    <View>
    <FlatList
      data={zona}
      keyExtractor={(item, index) => `${item}-${index}`}
      numColumns={2}
      renderItem={({ item }) => <ZonaItem item={item} />}
    />
    </View>
  );
};



export default Pacientes

const styles = StyleSheet.create({})