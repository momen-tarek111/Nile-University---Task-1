import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export interface ProfileCardProps {
  name: string;
  role: string;
  bio?: string;
  location?: string;
}

export function ProfileCard({ name, role, bio, location }: ProfileCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {name.charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>

      {location ? <Text style={styles.location}>{location}</Text> : null}
      {bio ? <Text style={styles.bio}>{bio}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  role: {
    fontSize: 15,
    fontWeight: '500',
    color: '#2563eb',
    marginBottom: 10,
  },
  location: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#334155',
    textAlign: 'center',
    lineHeight: 20,
  },
});