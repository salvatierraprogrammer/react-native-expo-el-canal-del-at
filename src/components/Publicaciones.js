import { StyleSheet, View, FlatList } from 'react-native';
import React from 'react';
import ZonaItem from '../components/ZonaItem';
import { zona } from '../data/zona';

const Publicaciones = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={zona}
        keyExtractor={(item) => item}
        numColumns={2}
        renderItem={({ item }) => <ZonaItem item={item} />}
      />
    </View>
  );
};

export default Publicaciones;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
