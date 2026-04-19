/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Community, Post, Notification, Conversation, Message, SocialComment } from './types';
import gosaImg from './assets/gosa.jpg';
import ebiseImg from './assets/ebise.jpg';
import ifnanImg from './assets/ifnan.jpg';
import bonaImg from './assets/bona.jpg';

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'm1',
    participantName: 'Ebise',
    participantAvatar: ebiseImg,
    lastMessage: 'The OSTA integration is ready for review.',
    updatedAt: '20m ago',
    unreadCount: 1,
    messages: [
      { id: 'msg1', senderId: 'u1', text: 'Hey Ebise, how is the authority project going?', createdAt: '1h ago' },
      { id: 'msg2', senderId: 'u2', text: 'It is going great! The OSTA integration is ready for review.', createdAt: '20m ago' },
    ]
  },
  {
    id: 'm2',
    participantName: 'Ifnan',
    participantAvatar: ifnanImg,
    lastMessage: 'Let\'s talk about the business expansion tomorrow.',
    updatedAt: '2h ago',
    unreadCount: 0,
    messages: [
      { id: 'msg3', senderId: 'u3', text: 'Let\'s talk about the business expansion tomorrow.', createdAt: '2h ago' },
    ]
  },
  {
    id: 'm3',
    participantName: 'Bona Tamirat',
    participantAvatar: bonaImg,
    lastMessage: 'The production servers are scaling perfectly.',
    updatedAt: '1d ago',
    unreadCount: 0,
    messages: [
      { id: 'msg4', senderId: 'u4', text: 'The production servers are scaling perfectly.', createdAt: '1d ago' },
    ]
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'mention',
    message: 'mentioned you in a post: "Working on the next big update for GoGo!"',
    fromUserName: 'Ebise',
    fromUserAvatar: ebiseImg,
    createdAt: '5m ago',
    isRead: false,
    postId: 'p1',
  },
  {
    id: 'n2',
    type: 'follow',
    message: 'started following you',
    fromUserName: 'Ifnan',
    fromUserAvatar: ifnanImg,
    createdAt: '1h ago',
    isRead: true,
  },
  {
    id: 'n3',
    type: 'comment',
    message: 'commented on your post: "History in the making, Gosa!"',
    fromUserName: 'Bona Tamirat',
    fromUserAvatar: bonaImg,
    createdAt: '3h ago',
    isRead: true,
    postId: 'p4',
  },
];

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Gosa Gobena',
  username: 'gosa_gobena',
  avatar: gosaImg,
  cover: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200',
  bio: 'Founder & Architect of GoGo. Building a digital home for communities. Innovating at the intersection of social connection and technology.',
  followers: 52400,
  following: 120,
};

export const COMMUNITIES: Community[] = [
  {
    id: 'c1',
    name: 'Tech Oromia',
    slug: 'tech-oromia',
    description: 'The hub for innovation and development in the region.',
    icon: '🚀',
    memberCount: 15600,
  },
  {
    id: 'c2',
    name: 'Full Stack Titans',
    slug: 'full-stack',
    description: 'Mastering every layer of the modern web.',
    icon: '🔥',
    memberCount: 89000,
  },
];

export const MOCK_USERS: User[] = [
  CURRENT_USER,
  {
    id: 'u2',
    name: 'Ebise',
    username: 'ebise_dev',
    avatar: ebiseImg,
    cover: 'https://images.unsplash.com/photo-1555066931-4a1b2a1a4531?auto=format&fit=crop&q=80&w=1200',
    bio: 'Software Developer at Oromia Science and Technology Authority. Architecting the future of digital ecosystems.',
    followers: 12400,
    following: 450,
  },
  {
    id: 'u3',
    name: 'Ifnan',
    username: 'ifnan_biz',
    avatar: ifnanImg,
    cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    bio: 'Business Strategist & Entrepreneur. Focused on scaling sustainable ecosystems and community growth.',
    followers: 8900,
    following: 1200,
  },
  {
    id: 'u4',
    name: 'Bona Tamirat',
    username: 'bona_billion',
    avatar: bonaImg,
    cover: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    bio: 'Full Stack Developer & Visionary. Building massive-scale systems and high-impact technology.',
    followers: 35000,
    following: 300,
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    authorId: 'u2',
    authorName: 'Ebise',
    authorUsername: 'ebise_dev',
    authorAvatar: ebiseImg,
    content: 'Deep diving into software architectural patterns at OSTA. Quality engineering is the foundation of progress. 🏺💻 #TechOromia #OSTA',
    image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=1200',
    likes: 1240,
    comments: 45,
    shares: 32,
    isLiked: false,
    createdAt: '2h ago',
    communityId: 'c1',
    communityName: 'Tech Oromia',
  },
  {
    id: 'p2',
    authorId: 'u3',
    authorName: 'Ifnan',
    authorUsername: 'ifnan_biz',
    authorAvatar: ifnanImg,
    content: 'Strategic growth is about more than numbers; it\'s about building ecosystems that last. Thrilled to see the GoGo community flourishing and expanding into new markets.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    likes: 892,
    comments: 24,
    shares: 112,
    isLiked: false,
    createdAt: '4h ago',
    communityId: 'c1',
    communityName: 'Tech Oromia',
  },
  {
    id: 'p3',
    authorId: 'u4',
    authorName: 'Bona Tamirat',
    authorUsername: 'bona_billion',
    authorAvatar: bonaImg,
    content: 'Just deployed a new scaling layer. From graduation to global systems, the journey of code never ends. We are building systems that can handle a billion interactions. 🎓💸 #FullStack #BillionaireMindset',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?auto=format&fit=crop&q=80&w=1200',
    likes: 3500,
    comments: 215,
    shares: 450,
    isLiked: false,
    createdAt: '6h ago',
    communityId: 'c2',
    communityName: 'Full Stack Titans',
  },
  {
    id: 'p4',
    authorId: 'u1',
    authorName: 'Gosa Gobena',
    authorUsername: 'gosa_gobena',
    authorAvatar: gosaImg,
    content: "Welcome to GoGo! This platform is built for you—the innovators, the dreamers, and the builders. We've just reached a major milestone in community engagement. Let's make history together. 🌍✨",
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200',
    likes: 12050,
    comments: 890,
    shares: 1560,
    isLiked: false,
    isReported: false,
    reports: 0,
    createdAt: '1h ago',
    communityId: 'c1',
    communityName: 'Tech Oromia',
  },
  {
    id: 'p5',
    authorId: 'u1',
    authorName: 'Gosa Gobena',
    authorUsername: 'gosa_gobena',
    authorAvatar: gosaImg,
    content: "Team session at our new innovation hub! 🚀 Collaborative energy is at an all-time high with Ebise, Bona, and Ifnan. We are defining the future of social engagement. #GoGoTeam #Innovation #BuildingTogether",
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200',
    likes: 25600,
    comments: 1240,
    shares: 850,
    isLiked: true,
    createdAt: '10m ago',
    communityId: 'c1',
    communityName: 'Tech Oromia',
  },
];

export const MOCK_COMMENTS: SocialComment[] = [
  {
    id: 'cm1',
    postId: 'p1',
    authorId: 'u1',
    authorName: 'Gosa Gobena',
    authorAvatar: gosaImg,
    content: 'Great patterns, Ebise! Looking forward to the results.',
    createdAt: '1h ago',
  },
  {
    id: 'cm2',
    postId: 'p1',
    authorId: 'u4',
    authorName: 'Bona Tamirat',
    authorAvatar: bonaImg,
    content: 'The architectural integrity here is impressive.',
    createdAt: '1h ago',
  },
  {
    id: 'cm3',
    postId: 'p4',
    authorId: 'u2',
    authorName: 'Ebise',
    authorAvatar: ebiseImg,
    content: 'History in the making indeed!',
    createdAt: '30m ago',
  }
];
