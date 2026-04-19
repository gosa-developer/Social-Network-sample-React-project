/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  cover?: string;
  followers: number;
  following: number;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  memberCount: number;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isReported?: boolean;
  reports?: number;
  createdAt: string;
  communityId?: string;
  communityName?: string;
}

export interface SocialComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'mention' | 'follow' | 'like' | 'comment';
  message: string;
  fromUserName: string;
  fromUserAvatar: string;
  createdAt: string;
  isRead: boolean;
  postId?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  updatedAt: string;
  unreadCount: number;
  messages: Message[];
}
