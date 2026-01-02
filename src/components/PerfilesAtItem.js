import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Entypo } from '@expo/vector-icons';

const PerfilesAtItem = ({ item, onPress, perfil }) => {
  const navigation = useNavigation();

  // Si es zona (string), lo muestro directo
  const displayName = typeof item === "string"
    ? item
    : item?.nombreCompleto ?? "Sin nombre";

  return (
    <TouchableOpacity
      onPress={
        onPress
          ? onPress
          : () => navigation.navigate("perfilesList", { item })
      }
      style={styles.cardContainer}
    >
      <Text style={styles.cardText}>{displayName}</Text>

      {!perfil && (
        <View style={styles.communicationIcon}>
          <Entypo name="location" size={20} color="black" />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1,
    margin: 5,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    backgroundColor: '#fff',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardText: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  communicationIcon: {
    width: 20,
    height: 20,
    marginLeft: 10,
  },
});

export default PerfilesAtItem;
