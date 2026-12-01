import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { ProfileCard } from './components/ProfileCard';

export default function App() {
  return (
    <View style={styles.container}>
      <ProfileCard
        name="Momen Tarek"
        role="Full-Stack & Mobile Developer"
        location="Cairo, Egypt"
        bio="Building clean web and mobile applications with React, React Native, and TypeScript."
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
});