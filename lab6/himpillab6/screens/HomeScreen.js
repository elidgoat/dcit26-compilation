import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import products from '../data/products';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>☕ Our Cafe Menu 🥐</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => navigation.navigate('Product', { product: item })}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardRating}>⭐ {item.rating}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3e2723',
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e1ad01',
    marginBottom: 16,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#5d4037',
    borderLeftWidth: 8,
    borderLeftColor: '#e1ad01',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  pressed: {
    backgroundColor: '#4e342e',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f5e6c8',
  },
  cardRating: {
    fontSize: 14,
    color: '#e1ad01',
    marginTop: 4,
  },
});