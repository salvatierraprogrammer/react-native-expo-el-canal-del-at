import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function HomeHeaderBanner() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* TEXTO PRINCIPAL */}
      <View style={styles.headerText}>
        <Text style={styles.title}>
          Conectamos acompañantes terapéuticos
        </Text>
        <Text style={styles.subtitle}>
          con casos reales cerca tuyo.
        </Text>
      </View>

      {/* BANNER CTA */}
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.banner}
        onPress={() => navigation.navigate('Home')}
      >
     

        <View style={styles.bannerContent}>
          <Text style={styles.bannerText}>
            Versión gratuita
          </Text>
          <Text style={styles.bannerHighlight}>
            Accedé a más oportunidades
          </Text>
        </View>

        <MaterialCommunityIcons
          name="chevron-right"
          size={28}
          color="#2E7D78"
        />
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: '#F7F9FC',
  },

  headerText: {
    marginBottom: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2933',
  },

  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },

  banner: {
    backgroundColor: '#E6F4F1',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  bannerContent: {
    flex: 1,
    marginRight: 10,
  },

  bannerText: {
    fontSize: 13,
    color: '#2E7D78',
    fontWeight: '600',
  },

  bannerHighlight: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2933',
    marginTop: 4,
  },
});
