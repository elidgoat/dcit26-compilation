import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{String(value ?? 'N/A')}</Text>
    </View>
  );
}

export default function ProfileScreen({ route }) {
  const { user } = route.params;
  const { name, location, login, dob, registered, id } = user;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: user.picture.large }} style={styles.image} />
        <Text style={styles.fullName}>
          {name.title} {name.first} {name.last}
        </Text>
        <Text style={styles.username}>@{login.username}</Text>
      </View>

      <Section title="👤 Personal">
        <Row label="Title" value={name.title} />
        <Row label="First Name" value={name.first} />
        <Row label="Last Name" value={name.last} />
        <Row label="Gender" value={user.gender} />
        <Row label="Age" value={dob.age} />
        <Row label="Birthday" value={new Date(dob.date).toDateString()} />
        <Row label="Nationality" value={user.nat} />
      </Section>

      <Section title="📞 Contact">
        <Row label="Email" value={user.email} />
        <Row label="Phone" value={user.phone} />
        <Row label="Cell" value={user.cell} />
      </Section>

      <Section title="📍 Location">
        <Row
          label="Street"
          value={`${location.street.number} ${location.street.name}`}
        />
        <Row label="City" value={location.city} />
        <Row label="State" value={location.state} />
        <Row label="Country" value={location.country} />
        <Row label="Postcode" value={location.postcode} />
        <Row
          label="Coordinates"
          value={`${location.coordinates.latitude}, ${location.coordinates.longitude}`}
        />
        <Row
          label="Timezone"
          value={`${location.timezone.offset} (${location.timezone.description})`}
        />
      </Section>

      <Section title="🔐 Login">
        <Row label="Username" value={login.username} />
        <Row label="Password" value={login.password} />
        <Row label="UUID" value={login.uuid} />
      </Section>

      <Section title="🪪 Other">
        <Row label="Registered" value={new Date(registered.date).toDateString()} />
        <Row label="Years Registered" value={registered.age} />
        <Row label="ID Name" value={id.name} />
        <Row label="ID Value" value={id.value} />
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ede7ff',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#7b2ff7',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#3ddc97',
  },
  fullName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 12,
    textAlign: 'center',
  },
  username: {
    fontSize: 15,
    color: '#d8c8ff',
    marginTop: 4,
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 6,
    borderLeftColor: '#3ddc97',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#5b21b6',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f0eaff',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#8b7bb0',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#3b0764',
    flex: 2,
    textAlign: 'right',
  },
});