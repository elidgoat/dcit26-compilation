import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ThemedButton from '../components/ThemedButton';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Screen</Text>
      <Text style={styles.text}>
        This app shows the Stack Navigator and the Drawer Navigator.
      </Text>
      <ThemedButton
        title="Go to Home"
        onPress={() => navigation.navigate('HomeStack')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a1f44',
    padding: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: '#c9d3e6',
    textAlign: 'center',
  },
});