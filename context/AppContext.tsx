import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  CURRENT_USER,
  INITIAL_CONVERSATIONS,
  INITIAL_POSTS,
  INITIAL_STORIES,
  USERS_API,
} from '@/data/mockData';
import type { Conversation, Message, Post, Story, User } from '@/types';

type AppContextValue = {
  currentUser: User;
  posts: Post[];
  stories: Story[];
  favorites: string[]; // ids des posts
  likedPosts: string[];
  conversations: Conversation[];
  isLoading: boolean;
  // Actions
  addPost: (image: string, caption?: string) => void;
  toggleLike: (postId: string) => void;
  toggleFavorite: (postId: string) => void;
  sendMessage: (conversationId: string, text: string) => void;
  startConversation: (
    userId: string,
    userName: string,
    userAvatar: string,
    firstMessage?: string,
  ) => string;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [conversations, setConversations] =
    useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Consommation d'une API JSON pour enrichir les stories au démarrage
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(USERS_API);
        const json = await res.json();
        if (cancelled) return;
        const apiStories: Story[] = (json?.results ?? [])
          .slice(0, 8)
          .map((u: any, idx: number) => ({
            id: `api-story-${idx}`,
            userId: `api-u-${idx}`,
            userName: `${u.name?.first ?? 'User'}`,
            avatar: u.picture?.large ?? u.picture?.medium ?? '',
          }));
        if (apiStories.length > 0) {
          setStories((prev) => [...prev, ...apiStories]);
        }
      } catch {
        // en cas d'échec on garde les stories initiales
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const addPost = useCallback(
    (image: string, caption?: string) => {
      const newPost: Post = {
        id: `p-${Date.now()}`,
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorAvatar: currentUser.avatar,
        image,
        caption,
        createdAt: Date.now(),
        likes: 0,
        conversations: 0,
        follows: currentUser.followers,
      };
      setPosts((prev) => [newPost, ...prev]);
      setCurrentUser((u) => ({ ...u, posts: u.posts + 1 }));
    },
    [currentUser],
  );

  const toggleLike = useCallback((postId: string) => {
    setLikedPosts((prev) => {
      const already = prev.includes(postId);
      return already ? prev.filter((id) => id !== postId) : [...prev, postId];
    });
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const wasLiked = likedPosts.includes(postId);
        return { ...p, likes: p.likes + (wasLiked ? -1 : 1) };
      }),
    );
  }, [likedPosts]);

  const toggleFavorite = useCallback((postId: string) => {
    setFavorites((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId],
    );
  }, []);

  // Envoie un message de MOI vers la conversation. Aucune réponse automatique.
  const sendMessage = useCallback((conversationId: string, text: string) => {
    if (!text.trim()) return;
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== conversationId) return c;
        const msg: Message = {
          id: `m-${Date.now()}`,
          text: text.trim(),
          fromMe: true,
          createdAt: Date.now(),
        };
        return {
          ...c,
          messages: [...c.messages, msg],
          lastMessage: msg.text,
        };
      }),
    );
  }, []);

  // Crée une nouvelle conversation, éventuellement avec un premier message
  // envoyé par MOI. Si `firstMessage` est vide ou omis, la conversation est
  // créée vide — l'autre personne ne répond jamais automatiquement.
  const startConversation = useCallback(
    (
      userId: string,
      userName: string,
      userAvatar: string,
      firstMessage?: string,
    ): string => {
      const existing = conversations.find((c) => c.userId === userId);
      if (existing) {
        if (firstMessage && firstMessage.trim()) {
          sendMessage(existing.id, firstMessage);
        }
        return existing.id;
      }
      const id = `c-${Date.now()}`;
      const initialMessages: Message[] = [];
      let last = '';
      if (firstMessage && firstMessage.trim()) {
        const msg: Message = {
          id: `m-${Date.now()}`,
          text: firstMessage.trim(),
          fromMe: true,
          createdAt: Date.now(),
        };
        initialMessages.push(msg);
        last = msg.text;
      }
      const conv: Conversation = {
        id,
        userId,
        userName,
        userAvatar,
        lastMessage: last,
        messages: initialMessages,
      };
      setConversations((prev) => [conv, ...prev]);
      return id;
    },
    [conversations, sendMessage],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      currentUser,
      posts,
      stories,
      favorites,
      likedPosts,
      conversations,
      isLoading,
      addPost,
      toggleLike,
      toggleFavorite,
      sendMessage,
      startConversation,
    }),
    [
      currentUser,
      posts,
      stories,
      favorites,
      likedPosts,
      conversations,
      isLoading,
      addPost,
      toggleLike,
      toggleFavorite,
      sendMessage,
      startConversation,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
