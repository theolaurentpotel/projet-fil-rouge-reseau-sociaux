import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '@/context/AppContext';

export default function ConversationDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { conversations, sendMessage } = useApp();
  const [draft, setDraft] = useState('');
  const listRef = useRef<FlatList>(null);

  const conv = conversations.find((c) => c.id === id);
  if (!conv) {
    return (
      <SafeAreaView style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backRow}>
          <Ionicons name="arrow-back" size={22} color="#111" />
        </Pressable>
        <View style={styles.center}>
          <Text>Conversation introuvable</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(conv.id, draft);
    setDraft('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 60);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Ionicons name="arrow-back" size={22} color="#111" />
          </Pressable>
          <View style={styles.headerUserBlock}>
            <Image source={{ uri: conv.userAvatar }} style={styles.headerAvatar} />
            <Text style={styles.userName}>{conv.userName}</Text>
          </View>
        </View>

        {conv.messages.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="chatbubble-ellipses-outline" size={40} color="#ccc" />
            <Text style={styles.emptyText}>
              Écris le premier message à {conv.userName.split(' ')[0]}.
            </Text>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={conv.messages}
            keyExtractor={(m) => m.id}
            contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
            onContentSizeChange={() =>
              listRef.current?.scrollToEnd({ animated: false })
            }
            renderItem={({ item }) => (
              <View
                style={[
                  styles.bubble,
                  item.fromMe ? styles.bubbleMe : styles.bubbleOther,
                ]}>
                <Text style={styles.bubbleText}>{item.text}</Text>
              </View>
            )}
          />
        )}

        <View style={styles.inputBar}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Écrire un message…"
            placeholderTextColor="#999"
            style={styles.input}
            multiline
          />
          <Pressable
            onPress={handleSend}
            style={styles.sendBtn}
            accessibilityLabel="Envoyer">
            <Ionicons name="send" size={18} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  backRow: { padding: 12 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 16,
  },
  headerUserBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#fff',
  },
  userName: { fontWeight: '700', fontSize: 16, color: '#111' },
  bubble: {
    maxWidth: '78%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  bubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: '#DFF6F3',
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: '#F1F1F1',
  },
  bubbleText: { color: '#111', fontSize: 14, lineHeight: 20 },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    marginTop: 12,
    textAlign: 'center',
    color: '#888',
    fontSize: 14,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    borderTopWidth: 0.5,
    borderTopColor: '#eee',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 120,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F4F4F4',
    color: '#111',
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: '#0AB1B1',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
