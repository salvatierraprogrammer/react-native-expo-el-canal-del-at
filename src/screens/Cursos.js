import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import React from 'react';

const DATA = [
  {
    id: 1,
    titulo: "Curso de Acompañante Terapéutico",
    descripcion: "Formación inicial completa, rol del AT, encuadre y estrategias de intervención.",
    imagen: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    id: 2,
    titulo: "Taller de Autismo y Apoyos Visuales",
    descripcion: "Aprendé a utilizar apoyos TEACCH, pictogramas y rutinas.",
    imagen: "https://cdn-icons-png.flaticon.com/512/3940/3940056.png",
  },
  {
    id: 3,
    titulo: "Intervención en Crisis",
    descripcion: "Técnicas de contención, desescalamiento y comunicación asertiva.",
    imagen: "https://cdn-icons-png.flaticon.com/512/3208/3208679.png",
  },
  {
    id: 4,
    titulo: "Salud Mental en Adolescencia",
    descripcion: "Introducción a problemáticas actuales y herramientas para intervenir.",
    imagen: "https://cdn-icons-png.flaticon.com/512/4322/4322991.png",
  },
];

const Cursos = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Cursos y Talleres</Text>

      {DATA.map((c) => (
        <TouchableOpacity key={c.id} style={styles.card}>
          <Image source={{ uri: c.imagen }} style={styles.imagen} />

          <View style={styles.info}>
            <Text style={styles.cardTitulo}>{c.titulo}</Text>
            <Text style={styles.cardDescripcion}>{c.descripcion}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default Cursos;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f8f9fa",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  imagen: {
    width: 70,
    height: 70,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  cardDescripcion: {
    fontSize: 14,
    color: "#555",
  },
});
