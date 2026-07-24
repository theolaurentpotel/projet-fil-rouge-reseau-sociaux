import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Post } from '@/types';

import { timeAgo } from './timeAgo';

type Props = { post: Post };

export function PostCard({ post }: Props) {
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(`/post/${post.id}`)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
      <Image
        source={{ uri: post.image }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.overlay}>
        <Image source={{ uri: post.authorAvatar }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{post.authorName}</Text>
          <Text style={styles.time}>{timeAgo(post.createdAt)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#eee',
    height: 220,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 30,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#fff',
  },
  name: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  time: {
    color: '#f2f2f2',
    fontSize: 11,
  },
});
