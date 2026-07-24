import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PostCard } from '@/components/app/PostCard';
import { StoriesRow } from '@/components/app/StoriesRow';
import { useApp } from '@/context/AppContext';

export default function FeedScreen() {
  const { posts, stories } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 90 }}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Feed</Text>
            <StoriesRow stories={stories} />
          </View>
        }
        renderItem={({ item }) => <PostCard post={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginHorizontal: 20,
    marginTop: 8,
    marginBottom: 12,
    color: '#111',
  },
});
