import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

const ACCENT = '#0AB1B1';

export default function ProfileScreen() {
  const { currentUser, posts, favorites } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState<'posts' | 'saved'>('posts');

  const myPosts = useMemo(
    () => posts.filter((p) => p.authorId === currentUser.id),
    [posts, currentUser.id],
  );
  const savedPosts = useMemo(
    () => posts.filter((p) => favorites.includes(p.id)),
    [posts, favorites],
  );

  const data = tab === 'posts' ? myPosts : savedPosts;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerCard}>
        <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.username}>{currentUser.username}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Posts</Text>
          <Text style={styles.statValue}>{currentUser.posts}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Followers</Text>
          <Text style={styles.statValue}>
            {currentUser.followers.toLocaleString('en-US')}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Follows</Text>
          <Text style={styles.statValue}>{currentUser.follows}</Text>
        </View>
      </View>

      <View style={styles.tabRow}>
        <Pressable
          onPress={() => setTab('posts')}
          hitSlop={12}
          style={[styles.tabBtn, tab === 'posts' && styles.tabActive]}>
          <Ionicons
            name="images-outline"
            size={22}
            color={tab === 'posts' ? ACCENT : '#888'}
          />
        </Pressable>
        <Pressable
          onPress={() => setTab('saved')}
          hitSlop={12}
          style={[styles.tabBtn, tab === 'saved' && styles.tabActive]}>
          <Ionicons
            name="bookmark-outline"
            size={22}
            color={tab === 'saved' ? ACCENT : '#888'}
          />
        </Pressable>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 8, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 100, gap: 8, paddingTop: 8 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {tab === 'posts' ? 'Aucun post publié.' : 'Aucun favori.'}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/post/${item.id}`)}
            style={styles.gridItem}>
            <Image source={{ uri: item.image }} style={styles.gridImage} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerCard: {
    alignItems: 'center',
    backgroundColor: '#DFF6F3',
    paddingVertical: 20,
    marginHorizontal: 16,
    borderRadius: 24,
    marginTop: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: '#fff',
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111',
    marginTop: 8,
  },
  username: { fontSize: 13, color: '#555', marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    marginBottom: 8,
  },
  stat: { alignItems: 'center' },
  statLabel: { color: '#666', fontSize: 13 },
  statValue: { color: '#111', fontWeight: '800', fontSize: 18, marginTop: 2 },
  tabRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    marginHorizontal: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tabBtn: { padding: 12 },
  tabActive: { borderBottomWidth: 2, borderBottomColor: ACCENT },
  empty: { paddingHorizontal: 40, paddingTop: 40, alignItems: 'center' },
  emptyText: { color: '#888', textAlign: 'center' },
  gridItem: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#eee',
  },
  gridImage: { width: '100%', height: '100%' },
});
