import { Trip, User, ChatMessage } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Alex Chen', avatar: '👨‍💻', email: 'alex@example.com' },
  { id: '2', name: 'Maya Patel', avatar: '🧑‍🎨', email: 'maya@example.com' },
  { id: '3', name: 'Jordan Kim', avatar: '👩‍🚀', email: 'jordan@example.com' },
  { id: '4', name: 'Sam Rodriguez', avatar: '🧑‍🎸', email: 'sam@example.com' },
];

export const mockTrips: Trip[] = [
  {
    id: '1',
    title: 'Weekend Temple Hopping',
    city: 'Kyoto',
    host: mockUsers[0],
    dates: 'March 15-17',
    flexible: false,
    members: 3,
    capacity: 6,
    priceEstimate: '$400-600',
    description: 'Looking for culture vultures who want to hit up all the major temples without rushing. We\'ll take our time, grab amazing food between spots, and maybe catch a traditional tea ceremony.',
    tags: ['Culture', 'Photography', 'Food'],
    photo: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
    isPublic: true,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Northern Lights Chase',
    city: 'Reykjavik',
    host: mockUsers[1],
    dates: null,
    flexible: true,
    members: 2,
    capacity: 4,
    priceEstimate: '$800-1200',
    description: 'Flexible dates for optimal aurora viewing. I\'ve got the photography gear and local contacts. You bring the sense of adventure and warm clothes.',
    tags: ['Adventure', 'Photography', 'Nature'],
    isPublic: true,
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    title: 'Food Market Marathon',
    city: 'Istanbul',
    host: mockUsers[2],
    dates: 'April 5-8',
    flexible: false,
    members: 4,
    capacity: 8,
    priceEstimate: '$300-500',
    description: 'Four days of eating our way through Istanbul\'s best markets and street food. Warning: stretchy pants required.',
    tags: ['Food', 'Culture', 'Markets'],
    isPublic: true,
    createdAt: '2024-01-12',
  },
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Alex Chen',
    userAvatar: '👨‍💻',
    message: 'Hey everyone! Just booked my flights. Who else is confirmed?',
    timestamp: '2024-01-20T10:30:00Z',
  },
  {
    id: '2',
    userId: '2',
    userName: 'Maya Patel',
    userAvatar: '🧑‍🎨',
    message: 'Confirmed! Found a great camera rental place near our hotel.',
    timestamp: '2024-01-20T10:45:00Z',
  },
];
