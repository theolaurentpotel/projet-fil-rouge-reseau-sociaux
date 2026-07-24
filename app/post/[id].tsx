import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

const ACCENT = '#0AB1B1';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { posts, likedPosts, favorites, toggleLike, toggleFavorite, startConversation } =
    useApp();

  const post = posts.find((p) => p.id === id);
  if (!post) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backRow}>
          <Ionicons name="chevron-back" size={22} color="#0AB1B1" />
          <Text style={styles.backText}>Go back</Text>
        </Pressable>
        <View style={styles.center}>
          <Text>Post introuvable</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isLiked = likedPosts.includes(post.id);
  const isFav = favorites.includes(post.id);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Pressable onPress={() => router.back()} style={styles.backRow}>
          <Ionicons name="chevron-back" size={22} color={ACCENT} />
          <Text style={styles.backText}>Go back</Text>
        </Pressable>

        <View style={styles.headerRow}>
          <Image source={{ uri: post.authorAvatar }} style={styles.avatar} />
          <Text style={styles.authorName}>{post.authorName}</Text>
          <Pressable
            style={styles.msgBtn}
            onPress={() => {
              const cid = startConversation(
                post.authorId,
                post.authorName,
                post.authorAvatar,
                '',
              );
              router.push(`/conversation/${cid}`);
            }}
            accessibilityLabel="Envoyer un message">
            <Ionicons name="chatbubble-outline" size={18} color="#fff" />
          </Pressable>
        </View>

        <Image
          source={{ uri: post.image }}
          style={styles.image}
          contentFit="cover"
        />

        <View style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Likes</Text>
              <Text style={styles.statValue}>{post.likes}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Conversations</Text>
              <Text style={styles.statValue}>{post.conversations}</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Follows</Text>
              <Text style={styles.statValue}>{post.follows}</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <Pressable
              onPress={() => toggleLike(post.id)}
              hitSlop={12}
              accessibilityLabel={isLiked ? 'Unlike' : 'Like'}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={isLiked ? '#FF3B30' : '#111'}
              />
            </Pressable>
            <Pressable
              onPress={() => toggleFavorite(post.id)}
              hitSlop={12}
              accessibilityLabel={isFav ? 'Retirer des favoris' : 'Sauvegarder'}>
              <Ionicons
                name={isFav ? 'bookmark' : 'bookmark-outline'}
                size={26}
                color="#111"
              />
            </Pressable>
          </View>
        </View>

        {!!post.caption && <Text style={styles.caption}>{post.caption}</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backText: { color: ACCENT, fontSize: 16, marginLeft: 2, fontWeight: '500' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
  },
  authorName: {
    marginLeft: 12,
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    flex: 1,
  },
  msgBtn: {
    backgroundColor: ACCENT,
    padding: 8,
    borderRadius: 20,
  },
  image: {
    marginHorizontal: 16,
    borderRadius: 20,
    height: 260,
    backgroundColor: '#eee',
  },
  statsCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#DFF6F3',
    borderRadius: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  stat: { alignItems: 'center' },
  statLabel: { fontSize: 13, color: '#555', marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: '800', color: '#111' },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  caption: {
    marginHorizontal: 20,
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
});
