import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>Hannah C. Himpil</Text>

        <Text style={styles.label}>Age:</Text>
        <Text style={styles.value}>20</Text>

        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.value}>BSCS / 3rd Year / 4</Text>

        <Text style={styles.label}>About me:</Text>
        <Text style={styles.value}>
          I am a third-year Computer Science student who is responsible, organized, and willing to learn new things. I enjoy working on tasks that allow me to use my creativity, skills, and knowledge.
        </Text>

        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.value}>
          Maintained good academic performance and served as a research leader during Junior and Senior High School. Also gained experience in church activities, documentation, and multimedia production.
        </Text>

        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.value}>
          I have basic knowledge of Java, HTML, CSS, PHP, Microsoft Excel, and Google Workspace. I am also good at organizing files, editing videos, communicating, working with a team, and managing tasks.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8f0fe',
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1a237e',
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555555',
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    color: '#000000',
  },
});