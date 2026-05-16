export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  pronouns: string;
  joinedAt: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  createdAt: string;
  tags: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: User;
  attendees: number;
  imageUrl?: string;
  category: string;
}

export interface Resource {
  id: string;
  name: string;
  description: string;
  category: string;
  address?: string;
  phone?: string;
  website?: string;
  tags: string[];
  rating: number;
}

export interface ForumCategory {
  id: string;
  name: string;
  description: string;
  threadCount: number;
  postCount: number;
  icon: string;
}

export interface ForumThread {
  id: string;
  title: string;
  author: User;
  content: string;
  replies: number;
  views: number;
  createdAt: string;
  lastActivity: string;
  pinned: boolean;
}
