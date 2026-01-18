import { StyleSheet, View, FlatList } from 'react-native';
import React from 'react';
import ZonaItem from '../components/ZonaItem';
import { zona } from '../data/zona';

const Pacientes = () => {
  return (
    <View>
      <FlatList
        data={zona}
        horizontal               // 👈 SCROLL LATERAL
        keyExtractor={(item, index) => `${item}-${index}`}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => <ZonaItem item={item} />}
      />
    </View>
  );
};

export default Pacientes;

const styles = StyleSheet.create({});
