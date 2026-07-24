import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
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

const SUGGESTED_IMAGES = [
  'https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80',
];

export default function AddPostScreen() {
  const router = useRouter();
  const { addPost } = useApp();
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(SUGGESTED_IMAGES[0]);
  const [customUrl, setCustomUrl] = useState('');

  const handlePublish = () => {
    const final = customUrl.trim() || imageUrl;
    if (!final) {
      Alert.alert('Image requise', 'Sélectionnez ou renseignez une image.');
      return;
    }
    addPost(final, caption.trim() || undefined);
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
          <Text style={styles.label}>Aperçu</Text>
          <View style={styles.preview}>
            <Image
              source={{ uri: customUrl.trim() || imageUrl }}
              style={styles.previewImage}
              contentFit="cover"
            />
          </View>

          <Text style={styles.label}>Choisir une image</Text>
          <View style={styles.grid}>
            {SUGGESTED_IMAGES.map((url) => {
              const selected = imageUrl === url && !customUrl.trim();
              return (
                <Pressable
                  key={url}
                  onPress={() => {
                    setImageUrl(url);
                    setCustomUrl('');
                  }}
                  style={[
                    styles.thumbWrapper,
                    selected && styles.thumbSelected,
                  ]}>
                  <Image source={{ uri: url }} style={styles.thumb} contentFit="cover" />
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.label}>Ou coller une URL d&apos;image</Text>
          <TextInput
            value={customUrl}
            onChangeText={setCustomUrl}
            placeholder="https://…"
            placeholderTextColor="#999"
            autoCapitalize="none"
            style={styles.input}
          />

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
    height: 200,
    borderRadius: 20,
    backgroundColor: '#eee',
    overflow: 'hidden',
  },
  previewImage: { width: '100%', height: '100%' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  thumbWrapper: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbSelected: {
    borderColor: '#0AB1B1',
  },
  thumb: { width: '100%', height: '100%' },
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
