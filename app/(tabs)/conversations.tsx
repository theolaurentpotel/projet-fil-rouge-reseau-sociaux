import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

export default function ConversationsScreen() {
  const { conversations } = useApp();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.userName.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q),
    );
  }, [conversations, query]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </Pressable>
        <Text style={styles.title}>Conversations</Text>
        <Pressable
          onPress={() => router.push('/new-conversation')}
          hitSlop={12}
          accessibilityLabel="Nouvelle conversation">
          <Ionicons name="create-outline" size={24} color="#0AB1B1" />
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#8a8a8a" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="search contacts"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>
              Aucune conversation.{'\n'}Touche l&apos;icône en haut à droite pour en démarrer une.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.conversationItem,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => router.push(`/conversation/${item.id}`)}>
            <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.userName}>{item.userName}</Text>
              <Text numberOfLines={2} style={styles.lastMessage}>
                {item.lastMessage}
              </Text>
            </View>
          </Pressable>
        )}
      />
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
    paddingVertical: 8,
  },
  title: { fontSize: 22, fontWeight: '800', color: '#111' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#111' },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DFF6F3',
    borderRadius: 20,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
  },
  userName: {
    fontWeight: '700',
    fontSize: 15,
    color: '#111',
    marginBottom: 2,
  },
  lastMessage: {
    color: '#555',
    fontSize: 13,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    marginTop: 12,
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    lineHeight: 20,
  },
});
