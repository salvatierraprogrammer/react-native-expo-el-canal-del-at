import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// Assuming you have an icon for communication (e.g., an envelope)
import { Entypo } from '@expo/vector-icons';
// Replace with your icon path

const ZonaItem = ({ item, route }) => {
    
    const navigation = useNavigation();
  return (
    <TouchableOpacity onPress={()=> navigation.navigate("zona", {item})} style={styles.cardContainer}>
      <Text style={styles.cardText}>{item}</Text>
      <View style={styles.communicationIcon} >
      <Entypo name="location" size={20} color="black" />
      </View>

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flex: 1, // Allow cards to share available space evenly (optional)
    margin: 5, // Add some margin for spacing
    borderWidth: 1,
    borderColor: '#ddd', // Subtle border
    borderRadius: 5, // Rounded corners for visual appeal
    backgroundColor: '#fff', // White background
    padding: 10, // Internal padding for content
    flexDirection: 'row', // Arrange elements horizontally
    alignItems: 'center', // Align content vertically
  },
  cardText: {
    flex: 1, // Text occupies remaining space after icon
    fontSize: 16, // Adjust font size as needed
    fontWeight: 'bold', // Optional: Make text bold
    color: '#333', // Text color
  },
  communicationIcon: {
    width: 20,
    height: 20,
    marginLeft: 10, // Spacing between text and icon
  },
});

export default ZonaItem;