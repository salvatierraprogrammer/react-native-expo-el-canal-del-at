// src/components/NovedadesCard.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
} from 'react-native';

const novedades = [
  {
    id: '1',
    title: 'Nuevo curso disponible',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx98BdPxYxBKufehoS1vhkOb7FTS0xVgipNw&s',
  },
  {
    id: '2',
    title: 'Paciente destacado',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQasv1jTeCPeYaLh5GKfVPmf_BlQ-KrI697Gg&s',
  },
  {
    id: '3',
    title: 'Tips de acompañamiento',
    image: 'https://i.ytimg.com/vi/DqruU6Loeps/sddefault.jpg',
  },
];

const NovedadesCard = () => {
  return (
    <View>
      <Text style={styles.subTitle}>Novedades</Text>

      <FlatList
        data={novedades}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            {/* OVERLAY */}
            <View style={styles.overlay}>
              <Text numberOfLines={2} style={styles.title}>
                {item.title}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  subTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 10,
    marginLeft: 12,
    color: '#1c1c1c',
  },

  card: {
    marginRight: 12,
    width: 170,
    height: 120,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },

  title: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 18,
  },
});
export default NovedadesCard;