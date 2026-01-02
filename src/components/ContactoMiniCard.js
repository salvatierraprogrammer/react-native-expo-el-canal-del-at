import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const ContactoMiniCard = ({ photo, telefono, email }) => {
  return (
    <View style={styles.card}>
      {/* Avatar */}
      {photo ? (
        <Image source={{ uri: photo }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarFallback}>
          <MaterialCommunityIcons name="account" size={28} color="#6b7280" />
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Contacto del reclutador
        </Text>

        <Text style={styles.subtitle}>
          Los Acompañantes Terapéuticos se comunicarán por los siguientes medios
        </Text>

        <View style={styles.contactRow}>
          <MaterialCommunityIcons
            name="whatsapp"
            size={18}
            color="#16a34a"
          />
          <Text style={styles.contactText}>
            {telefono}
          </Text>
        </View>

        <View style={styles.contactRow}>
          <MaterialCommunityIcons
            name="email-outline"
            size={18}
            color="#2563eb"
          />
          <Text style={styles.contactText}>
            {email}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ContactoMiniCard;
const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 14,
  },

  avatarFallback: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
    marginBottom: 10,
    lineHeight: 18,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  contactText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#374151",
    fontWeight: "500",
  },
});
