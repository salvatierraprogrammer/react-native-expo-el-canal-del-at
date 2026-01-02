import React, { useEffect } from 'react';
import {
  StyleSheet,
  ScrollView,
  Text,
  View,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';

const PerfilesDetails = ({ route }) => {
  const { item } = route.params;
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: 'Acompañante Terepéutico',
      headerTitleAlign: 'center',
    });
  }, []);

  const contactar = () => {
    const telefono = item.telefono.replace(/[^0-9]/g, '');
    const mensaje = `Hola ${item.nombreCompleto}, te contacto por un caso de Acompañamiento Terapéutico.`;
    Linking.openURL(
      `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
    );
  };

  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>

        {/* PERFIL HEADER */}
        <View style={styles.profileCard}>
          <Image source={{ uri: item.images }} style={styles.avatar} />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.nombreCompleto}</Text>
            <Text style={styles.role}>{item.titulo}</Text>

            <View style={styles.statusRow}>
              <View
                style={[
                  styles.statusBadge,
                  item.estado === 'Disponible'
                    ? styles.available
                    : styles.notAvailable,
                ]}
              >
                <Text style={styles.statusText}>{item.estado}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* PERFIL PROFESIONAL */}
        <Section title="Perfil profesional">
          <Info icon="school" text={item.formacion} />
          <Info icon="assignment" text={item.experiencia} />
        </Section>

        {/* SOBRE MÍ */}
        {item.sobreMi && (
          <Section title="Perfil personal">
            <Text style={styles.paragraph}>{item.sobreMi}</Text>
          </Section>
        )}
         {/* UBICACIÓN */}
        <Section title="Ubicación y disponibilidad">
          <Info icon="location-on" text={`${item.localidad} · ${item.zona}`} />
          <Info icon="work-outline" text={item.preferenciaLaboral} />
        </Section>

        {/* CONTACTO */}
        <Section title="Datos de contacto">
          <Info icon="phone" text={item.telefono} />
          <Info icon="email" text={item.email} />
        </Section>
      </ScrollView>

      {/* CTA FIJO */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.cta} onPress={contactar}>
          <MaterialIcons name="chat" size={22} color="#fff" />
          <Text style={styles.ctaText}>
            Contactar para cubrir este caso
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

/* ---------------- COMPONENTES ---------------- */

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Info = ({ icon, text }) => (
  <View style={styles.infoRow}>
    <MaterialIcons name={icon} size={20} color="#4B5563" />
    <Text style={styles.infoText}>{text}</Text>
  </View>
);

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 120,
    backgroundColor: '#F4F6F9',
  },

  /* PERFIL */
  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginRight: 16,
  },

  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },

  role: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },

  statusRow: {
    marginTop: 8,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },

  available: {
    backgroundColor: '#DCFCE7',
  },

  notAvailable: {
    backgroundColor: '#FEF3C7',
  },

  /* SECCIONES */
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  infoText: {
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flexShrink: 1,
  },

  paragraph: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 21,
  },

  /* CTA */
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },

  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1976D2',
    paddingVertical: 15,
    borderRadius: 14,
  },

  ctaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
  },
});

export default PerfilesDetails;
