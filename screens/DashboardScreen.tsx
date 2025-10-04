// screens/DashboardScreen.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen() {
  const navigation = useNavigation<NavProp>();

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>My Dashboard</Text>

      <Button mode="contained" style={styles.button} onPress={() => navigation.navigate('CreateStory')}>
        Create Story
      </Button>

      <Button mode="outlined" style={styles.button} onPress={() => alert('My Stories (to be implemented)')}>
        My Stories
      </Button>

      <Button mode="outlined" style={styles.button} onPress={() => alert('Top Rated (to be implemented)')}>
        Top Rated
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { marginBottom: 20, fontWeight: '700' },
  button: { marginTop: 12 },
});
