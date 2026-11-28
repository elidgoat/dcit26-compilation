import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://randomuser.me/api');
      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError('Could not load user. Check your internet and try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>✨ Random User ✨</Text>

      {loading && <ActivityIndicator size="large" color="#7b2ff7" />}

      {!loading && error !== '' && <Text style={styles.error}>{error}</Text>}

      {!loading && user && (
        <View style={styles.card}>
          <Pressable
            onPress={() => navigation.navigate('Profile', { user })}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.image}
            />
          </Pressable>
          <Text style={styles.name}>
            {user.name.title} {user.name.first} {user.name.last}
          </Text>
          <Text style={styles.hint}>Tap the picture to see the full profile</Text>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={fetchUser}
      >
        <Text style={styles.buttonText}>Fetch Another User</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ede7ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#5b21b6',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    width: '100%',
    borderBottomWidth: 6,
    borderBottomColor: '#3ddc97',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 4,
    borderColor: '#7b2ff7',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3b0764',
    marginTop: 16,
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    color: '#8b7bb0',
    marginTop: 6,
  },
  error: {
    color: '#c0262d',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#7b2ff7',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginTop: 28,
  },
  pressed: {
    backgroundColor: '#5b21b6',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});