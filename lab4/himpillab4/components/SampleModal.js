import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
} from 'react-native';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={{ uri: 'https://i.pinimg.com/736x/1d/a6/d7/1da6d73b19c50ebe59d4d278d1a8df1b.jpg' }}
        />

        <Text style={styles.title}>About This Modal</Text>

        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>
            I have always loved lilies. There is something about their beauty that makes me appreciate the little things in life. They remind me that I don't have to be loud or perfect to be beautiful, and that growing takes time. Just like lilies, I want to bloom in my own way, even when life gets difficult. I believe that every season has its purpose, and sometimes, the best things happen when we learn to be patient with ourselves. Lilies remind me to stay gentle, keep growing, and never lose the beauty of being who I am. More than just my favorite flowers, they represent the kind of person I want to become: someone who grows with grace, finds beauty in simple things, and brings a little light wherever life takes her.
          </Text>
        </ScrollView>

        <View style={styles.buttonWrap}>
          <Button title="Close" color="#ff6fa5" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff6c9',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  image: {
    width: 260,
    height: 190,
    borderRadius: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#e91e8c',
    marginBottom: 10,
  },
  scroll: {
    flex: 1,
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#7a1f4d',
  },
  buttonWrap: {
    width: '60%',
    borderRadius: 14,
    overflow: 'hidden',
  },
});