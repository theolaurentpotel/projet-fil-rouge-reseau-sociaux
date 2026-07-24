import type { Conversation, Post, Story, User } from '@/types';

// L'utilisateur courant
export const CURRENT_USER: User = {
  id: 'me',
  name: 'John Doe',
  username: '@johndoe',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  posts: 35,
  followers: 1552,
  follows: 128,
};

// Annuaire de contacts (utilisé pour créer de nouvelles conversations
// et pour rendre les conversations existantes)
export type Contact = {
  id: number;
  name: string;
  avatar: string;
};

export const CONTACTS: Contact[] = [
  { id: 1, name: 'Gerta Gillian', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: 2, name: 'Jakob Curtis', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { id: 3, name: 'Art Venere', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
  { id: 4, name: 'Charlie Kelly', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
  { id: 5, name: 'Lenna Paprocki', avatar: 'https://randomuser.me/api/portraits/women/33.jpg' },
  { id: 6, name: 'Sim Redmon', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
  { id: 7, name: 'Mitsue Tollner', avatar: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { id: 8, name: 'Donette Foller', avatar: 'https://randomuser.me/api/portraits/men/78.jpg' },
  { id: 9, name: 'Simona Morasca', avatar: 'https://randomuser.me/api/portraits/women/50.jpg' },
  { id: 10, name: 'Mitsue Baral', avatar: 'https://randomuser.me/api/portraits/women/70.jpg' },
  { id: 11, name: 'Leota Dilliard', avatar: 'https://randomuser.me/api/portraits/women/25.jpg' },
  { id: 12, name: 'Sage Wieser', avatar: 'https://randomuser.me/api/portraits/men/30.jpg' },
  { id: 13, name: 'Kris Marrier', avatar: 'https://randomuser.me/api/portraits/men/40.jpg' },
  { id: 14, name: 'Minna Amigon', avatar: 'https://randomuser.me/api/portraits/men/12.jpg' },
  { id: 15, name: 'Abel Maclead', avatar: 'https://randomuser.me/api/portraits/men/60.jpg' },
  { id: 16, name: 'Meaghan Garufi', avatar: 'https://randomuser.me/api/portraits/women/20.jpg' },
  { id: 17, name: 'Fletcher Flosi', avatar: 'https://randomuser.me/api/portraits/men/72.jpg' },
  { id: 18, name: 'Willow Kusko', avatar: 'https://randomuser.me/api/portraits/women/62.jpg' },
];

function contactById(id: number): Contact {
  return CONTACTS.find((c) => c.id === id) ?? {
    id,
    name: `User ${id}`,
    avatar: `https://randomuser.me/api/portraits/lego/${id % 10}.jpg`,
  };
}

export const INITIAL_STORIES: Story[] = [
  { id: 's1', userId: 'u1', userName: 'Gerta', avatar: CONTACTS[0].avatar },
  { id: 's2', userId: 'u2', userName: 'Jakob', avatar: CONTACTS[1].avatar },
  { id: 's3', userId: 'u14', userName: 'Minna', avatar: CONTACTS[13].avatar },
  { id: 's4', userId: 'u8', userName: 'Donette', avatar: CONTACTS[7].avatar },
  { id: 's5', userId: 'u4', userName: 'Charlie', avatar: CONTACTS[3].avatar },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    authorId: 'u1',
    authorName: 'Gerta Gillian',
    authorAvatar: CONTACTS[0].avatar,
    image:
      'https://images.unsplash.com/photo-1470163395405-d2b80e7450ed?auto=format&fit=crop&w=800&q=80',
    caption: 'Beautiful cocktail',
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    likes: 8,
    conversations: 123,
    follows: 128,
  },
  {
    id: 'p2',
    authorId: 'u5',
    authorName: 'Lenna Paprocki',
    authorAvatar: CONTACTS[4].avatar,
    image:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80',
    caption: 'California sunset',
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    likes: 45,
    conversations: 12,
    follows: 300,
  },
  {
    id: 'p3',
    authorId: 'u2',
    authorName: 'Jakob Curtis',
    authorAvatar: CONTACTS[1].avatar,
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    caption: 'Foodie moment',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    likes: 120,
    conversations: 34,
    follows: 456,
  },
  {
    id: 'p4',
    authorId: 'u3',
    authorName: 'Art Venere',
    authorAvatar: CONTACTS[2].avatar,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    caption: 'Beach walk',
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    likes: 234,
    conversations: 56,
    follows: 800,
  },
  {
    id: 'p5',
    authorId: 'u7',
    authorName: 'Mitsue Tollner',
    authorAvatar: CONTACTS[6].avatar,
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80',
    caption: 'Nature love',
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
    likes: 89,
    conversations: 22,
    follows: 210,
  },
];

// Données fournies pour les conversations
const RAW_CONVERSATIONS: { id: number; userId: number; text: string }[] = [
  { id: 1, userId: 2, text: "Hey, how's it going?" },
  { id: 2, userId: 4, text: 'Yo, are you going to the wedding?' },
  { id: 3, userId: 14, text: "seriously! i'm not even playing!" },
  { id: 4, userId: 8, text: 'and then guess what happened... he started crying...!' },
  { id: 5, userId: 6, text: 'so, you know.' },
  {
    id: 6,
    userId: 16,
    text:
      "and then we went to this house, and it was really big, right? but like very cluttered, so it didn't look too good. se we got outta there",
  },
  { id: 7, userId: 6, text: 'so, you know.' },
];

export const INITIAL_CONVERSATIONS: Conversation[] = RAW_CONVERSATIONS.map(
  (raw) => {
    const contact = contactById(raw.userId);
    return {
      id: `c-${raw.id}`,
      userId: `u-${raw.userId}`,
      userName: contact.name,
      userAvatar: contact.avatar,
      lastMessage: raw.text,
      messages: [
        {
          id: `m-${raw.id}`,
          text: raw.text,
          fromMe: false,
          createdAt: Date.now() - 1000 * 60 * 30 * raw.id,
        },
      ],
    };
  },
);

// URL de l'API JSON (RandomUser + JSONPlaceholder au choix)
export const USERS_API = 'https://randomuser.me/api/?results=10&nat=us,fr,gb';
