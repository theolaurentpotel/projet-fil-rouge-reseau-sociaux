import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

export default function AddPostScreen() {
  const router = useRouter();
  const { addPost } = useApp();
  const [caption, setCaption] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permission requise',
        'Autorisez l’accès à vos photos pour choisir une image.',
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handlePublish = () => {
    if (!imageUri) {
      Alert.alert('Image requise', 'Sélectionnez une photo depuis vos fichiers.');
      return;
    }
    addPost(imageUri, caption.trim() || undefined);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Ionicons name="close" size={24} color="#111" />
          </Pressable>
          <Text style={styles.title}>Nouveau post</Text>
          <Pressable onPress={handlePublish} hitSlop={12}>
            <Text style={styles.publishText}>Publier</Text>
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
          <Text style={styles.label}>Photo</Text>

          {imageUri ? (
            <View style={styles.preview}>
              <Image
                source={{ uri: imageUri }}
                style={styles.previewImage}
                contentFit="cover"
              />
            </View>
          ) : (
            <Pressable style={styles.placeholder} onPress={pickImage}>
              <Ionicons name="image-outline" size={40} color="#0AB1B1" />
              <Text style={styles.placeholderText}>Aucune photo sélectionnée</Text>
            </Pressable>
          )}

          <Pressable style={styles.pickBtn} onPress={pickImage}>
            <Ionicons name="folder-open-outline" size={18} color="#fff" />
            <Text style={styles.pickBtnText}>
              {imageUri ? 'Changer de photo' : 'Choisir depuis mes fichiers'}
            </Text>
          </Pressable>

          <Text style={styles.label}>Légende</Text>
          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Écris quelque chose…"
            placeholderTextColor="#999"
            style={[styles.input, styles.captionInput]}
            multiline
          />

          <Pressable style={styles.publishBtn} onPress={handlePublish}>
            <Ionicons name="send" size={16} color="#fff" />
            <Text style={styles.publishBtnText}>Publier le post</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  title: { fontWeight: '700', fontSize: 16, color: '#111' },
  publishText: { color: '#0AB1B1', fontWeight: '700', fontSize: 15 },
  label: {
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
    color: '#333',
    fontSize: 14,
  },
  preview: {
    height: 260,
    borderRadius: 20,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  previewImage: { width: '100%', height: '100%' },
  placeholder: {
    height: 220,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#fafafa',
  },
  placeholderText: { color: '#666', fontSize: 14 },
  pickBtn: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0AB1B1',
    paddingVertical: 12,
    borderRadius: 30,
  },
  pickBtnText: { color: '#fff', fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111',
    fontSize: 14,
  },
  captionInput: { minHeight: 90, textAlignVertical: 'top' },
  publishBtn: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0AB1B1',
    paddingVertical: 14,
    borderRadius: 30,
  },
  publishBtnText: { color: '#fff', fontWeight: '700' },
});
