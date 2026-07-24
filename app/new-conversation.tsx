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
import { CONTACTS } from '@/data/mockData';

export default function NewConversationScreen() {
  const router = useRouter();
  const { startConversation, conversations } = useApp();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CONTACTS;
    return CONTACTS.filter((c) => c.name.toLowerCase().includes(q));
  }, [query]);

  const handleSelect = (contact: (typeof CONTACTS)[number]) => {
    // Si une conversation existe déjà, on la rouvre. Sinon on la crée vide
    // (aucun message initial : c'est l'utilisateur qui écrira).
    const existing = conversations.find((c) => c.userId === `u-${contact.id}`);
    if (existing) {
      router.replace(`/conversation/${existing.id}`);
      return;
    }
    const cid = startConversation(
      `u-${contact.id}`,
      contact.name,
      contact.avatar,
      '', // pas de premier message — l'utilisateur écrira lui-même
    );
    router.replace(`/conversation/${cid}`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerRow}>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <Ionicons name="close" size={24} color="#111" />
        </Pressable>
        <Text style={styles.title}>Nouvelle conversation</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#8a8a8a" />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Chercher un contact…"
          placeholderTextColor="#999"
          style={styles.searchInput}
          autoFocus
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.contactRow,
              pressed && { opacity: 0.85 },
            ]}
            onPress={() => handleSelect(item)}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <Text style={styles.contactName}>{item.name}</Text>
            <Ionicons name="chevron-forward" size={20} color="#bbb" />
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucun contact ne correspond.</Text>
        }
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
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  title: { fontWeight: '700', fontSize: 16, color: '#111' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: '#111' },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#f0f0f0',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  contactName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#111',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
  },
});
