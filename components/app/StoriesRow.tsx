import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { Story } from '@/types';

type Props = { stories: Story[] };

export function StoriesRow({ stories }: Props) {
  const router = useRouter();
  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}>
        <Pressable
          onPress={() => router.push('/add-post')}
          style={styles.addButton}
          accessibilityLabel="Ajouter une story">
          <Ionicons name="add" size={28} color="#fff" />
        </Pressable>
        {stories.map((s) => (
          <View key={s.id} style={styles.storyItem}>
            <View style={styles.ring}>
              <Image source={{ uri: s.avatar }} style={styles.storyAvatar} />
            </View>
            <Text numberOfLines={1} style={styles.storyName}>
              {s.userName}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#F3F3F3',
    marginHorizontal: 16,
    borderRadius: 24,
    paddingVertical: 12,
    marginBottom: 16,
  },
  row: {
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 12,
  },
  addButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#D9D9D9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyItem: {
    alignItems: 'center',
    width: 68,
  },
  ring: {
    padding: 2,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#0AB1B1',
  },
  storyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  storyName: {
    fontSize: 11,
    marginTop: 4,
    color: '#333',
    maxWidth: 64,
  },
});
