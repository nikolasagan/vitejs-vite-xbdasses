export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
}

export interface Trip {
  id: string;
  title: string;
  city: string;
  host: User;
  dates: string | null;
  flexible: boolean;
  members: number;
  capacity: number;
  priceEstimate?: string;
  description: string;
  tags: string[];
  photo?: string;
  isPublic: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  message: string;
  timestamp: string;
}

export interface CreateTripData {
  city: string;
  title: string;
  dates?: string;
  capacity: number;
  priceEstimate?: string;
  description: string;
  tags: string[];
  photo?: File;
  isPublic: boolean;
}
