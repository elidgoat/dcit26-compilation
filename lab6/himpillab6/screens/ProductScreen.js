import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Key</Text>
        <Text style={styles.value}>{product.key}</Text>

        <Text style={styles.label}>Title</Text>
        <Text style={styles.title}>{product.title}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{product.description}</Text>

        <Text style={styles.label}>Rating</Text>
        <Text style={styles.rating}>⭐ {product.rating} / 5</Text>
      </View>

      <Pressable style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back to Menu</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3e2723',
    padding: 20,
  },
  card: {
    backgroundColor: '#5d4037',
    borderRadius: 14,
    padding: 18,
    borderTopWidth: 6,
    borderTopColor: '#e1ad01',
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#e1ad01',
    marginTop: 12,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f5e6c8',
  },
  value: {
    fontSize: 16,
    color: '#f5e6c8',
    lineHeight: 22,
  },
  rating: {
    fontSize: 18,
    color: '#e1ad01',
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#e1ad01',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#3e2723',
    fontSize: 16,
    fontWeight: 'bold',
  },
});