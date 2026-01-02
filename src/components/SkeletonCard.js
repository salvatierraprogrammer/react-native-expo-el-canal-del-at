import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function SkeletonCard({ width, height = 120 }) {
  return <View style={[styles.card, { width, height }]} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E5E7EB',
    borderRadius: 14,
    marginBottom: 12,
    opacity: 0.6,
  },
});
