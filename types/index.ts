export type User = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  posts: number;
  followers: number;
  follows: number;
};

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  image: string;
  caption?: string;
  createdAt: number; // timestamp
  likes: number;
  conversations: number;
  follows: number;
};

export type Message = {
  id: string;
  text: string;
  fromMe: boolean;
  createdAt: number;
};

export type Conversation = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  lastMessage: string;
  messages: Message[];
};

export type Story = {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
};
