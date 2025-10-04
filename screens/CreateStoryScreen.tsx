// screens/CreateStoryScreen.tsx
import React, { useState } from 'react';
import { ScrollView, TextInput, Image, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'CreateStory'>;

export default function CreateStoryScreen() {
  const navigation = useNavigation<NavProp>();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      alert('Permission required to access photos');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.8, allowsEditing: true });
    if (!result.canceled && result.assets?.length) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    // Placeholder for now — next step will upload to Firebase.
    alert('Saved locally (placeholder). Next step: upload to Firebase.');
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Create Story</Text>
      <TextInput placeholder="Title" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput
        placeholder="Short description"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.textarea]}
        multiline
      />
      <Button mode="outlined" onPress={pickImage} style={{ marginTop: 12 }}>
        Pick Cover Image
      </Button>
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : null}
      <Button mode="contained" onPress={handleSave} style={{ marginTop: 12 }}>
        Save
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginTop: 8 },
  textarea: { height: 120, textAlignVertical: 'top' },
  preview: { width: '100%', height: 300, marginTop: 12, borderRadius: 8 },
});
