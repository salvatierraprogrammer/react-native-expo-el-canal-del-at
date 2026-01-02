import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function DetalleNovedad({ route }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} />
      
      <Text style={styles.titulo}>{item.titulo}</Text>
      
      <View style={styles.metaRow}>
        <MaterialCommunityIcons name="calendar" size={16} color="#555" />
        <Text style={styles.metaText}> {item.fecha}</Text>
      </View>
      
      <View style={styles.metaRow}>
        <MaterialCommunityIcons name="tag-outline" size={16} color="#555" />
        <Text style={styles.metaText}> {item.tipo}</Text>
      </View>
      
      <Text style={styles.descripcion}>{item.descripcion}</Text>

      {/* Secciones profesionales según tipo */}
      {item.tipo === 'AT' && item.perfil && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Perfil del Acompañante Terapéutico</Text>
          <Text style={styles.sectionItem}>🧑‍⚕️ Experiencia: {item.perfil.experiencia}</Text>
          <Text style={styles.sectionItem}>📌 Especialidades: {item.perfil.especialidades.join(', ')}</Text>
          <Text style={styles.sectionItem}>⏰ Disponibilidad: {item.perfil.disponibilidad}</Text>
          <Text style={styles.sectionItem}>🏙 Ciudad: {item.perfil.ciudad}</Text>
          <Text style={styles.sectionItem}>✉️ Contacto: {item.perfil.contacto}</Text>
        </View>
      )}

      {item.tipo === 'Curso' && item.curso && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Detalles del Curso</Text>
          <Text style={styles.sectionItem}>⏱ Duración: {item.curso.duracion}</Text>
          <Text style={styles.sectionItem}>💻 Modalidad: {item.curso.modalidad}</Text>
          <Text style={styles.sectionItem}>🏆 Certificado: {item.curso.certificado ? 'Sí' : 'No'}</Text>
          <Text style={styles.sectionItem}>👨‍🏫 Instructores: {item.curso.instructores.join(', ')}</Text>
          <Text style={styles.sectionItem}>📈 Nivel: {item.curso.nivel}</Text>
          <Text style={styles.sectionItem}>✅ Requisitos: {item.curso.requisitos.join(', ')}</Text>
        </View>
      )}

      {item.tipo === 'Evento' && item.evento && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Información del Evento</Text>
          <Text style={styles.sectionItem}>💻 Modalidad: {item.evento.modalidad}</Text>
          <Text style={styles.sectionItem}>📅 Horario: {item.evento.horario}</Text>
          <Text style={styles.sectionItem}>👥 Cupo: {item.evento.cupo}</Text>
          <Text style={styles.sectionItem}>🎤 Ponentes: {item.evento.ponentes.join(', ')}</Text>
          <Text style={styles.sectionItem}>📋 Temario: {item.evento.temario.join(', ')}</Text>
          <Text style={[styles.sectionItem, { color: '#007bff' }]}>🔗 Inscripción: {item.evento.linkInscripcion}</Text>
        </View>
      )}

      {item.tipo === 'Tip' && item.tip && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tip Práctico</Text>
          <Text style={styles.sectionItem}>⚡ Dificultad: {item.tip.dificultad}</Text>
          <Text style={styles.sectionItem}>⏱ Tiempo estimado: {item.tip.tiempoEstimado}</Text>
          <Text style={styles.sectionItem}>💡 Contenido: {item.tip.contenido}</Text>
          <Text style={styles.sectionItem}>✍️ Autor: {item.tip.autor}</Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
    padding: 16
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: 16
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4
  },
  metaText: {
    fontSize: 14,
    color: '#555'
  },
  descripcion: {
    fontSize: 16,
    color: '#555',
    marginVertical: 12,
    lineHeight: 22
  },
  section: {
    backgroundColor: '#e0f7f1',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 8
  },
  sectionItem: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333'
  }
});
