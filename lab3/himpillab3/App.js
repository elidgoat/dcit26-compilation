import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (text.trim() === '') return;
    setItems([...items, { id: Date.now().toString(), name: text.trim() }]);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✿ My List ✿</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          placeholderTextColor="#d98aa8"
          value={text}
          onChangeText={setText}
        />
        <View style={styles.buttonWrap}>
          <Button title="ADD" color="#ff6fa5" onPress={addItem} />
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{index + 1}</Text>
            </View>
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ef',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e91e8c',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 46,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#ffd84d',
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#7a1f4d',
  },
  buttonWrap: {
    marginLeft: 10,
    borderRadius: 14,
    overflow: 'hidden',
  },
  list: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff6c9',
    borderLeftWidth: 8,
    borderLeftColor: '#ff6fa5',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#ffd84d',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  badgeText: {
    fontWeight: 'bold',
    color: '#c2185b',
  },
  itemText: {
    flex: 1,
    fontSize: 17,
    color: '#7a1f4d',
  },
});