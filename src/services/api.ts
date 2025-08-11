import { Trip, CreateTripData, User, ChatMessage } from '../types';
import { mockTrips, mockUsers, mockChatMessages } from '../utils/mockData';

// Mock API with localStorage persistence
class ApiService {
  private trips: Trip[] = this.loadTrips();
  private users: User[] = mockUsers;
  private currentUser: User | null = this.loadCurrentUser();

  private loadTrips(): Trip[] {
    const saved = localStorage.getItem('trips');
    return saved ? JSON.parse(saved) : mockTrips;
  }

  private saveTrips(): void {
    localStorage.setItem('trips', JSON.stringify(this.trips));
  }

  private loadCurrentUser(): User | null {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  }

  private saveCurrentUser(user: User | null): void {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  async getTrips(city?: string): Promise<Trip[]> {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
    let trips = this.trips;
    if (city) {
      trips = trips.filter(trip => trip.city.toLowerCase().includes(city.toLowerCase()));
    }
    return trips;
  }

  async getTripById(id: string): Promise<Trip | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return this.trips.find(trip => trip.id === id) || null;
  }

  async createTrip(data: CreateTripData): Promise<Trip> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (!this.currentUser) {
      throw new Error('Must be logged in to create trip');
    }

    const newTrip: Trip = {
      id: Date.now().toString(),
      title: data.title,
      city: data.city,
      host: this.currentUser,
      dates: data.dates || null,
      flexible: !data.dates,
      members: 1,
      capacity: data.capacity,
      priceEstimate: data.priceEstimate,
      description: data.description,
      tags: data.tags,
      isPublic: data.isPublic,
      createdAt: new Date().toISOString(),
    };

    this.trips.unshift(newTriip);
    this.saveTrips();
    return newTrip;
  }

  async joinTrip(tripId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const trip = this.trips.find(t => t.id === tripId);
    if (trip && trip.members < trip.capacity) {
      trip.members += 1;
      this.saveTrips();
    }
  }

  async login(email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const user = this.users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    this.currentUser = user;
    this.saveCurrentUser(user);
    return user;
  }

  async signup(name: string, email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user: User = {
      id: Date.now().toString(),
      name,
      email,
      avatar: '🧑‍🎭', // Default avatar
    };
    
    this.users.push(user);
    this.currentUser = user;
    this.saveCurrentUser(user);
    return user;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    this.saveCurrentUser(null);
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  async getChatMessages(tripId: string): Promise<ChatMessage[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockChatMessages;
  }

  async sendMessage(tripId: string, message: string): Promise<ChatMessage> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    if (!this.currentUser) {
      throw new Error('Must be logged in to send message');
    }

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: this.currentUser.id,
      userName: this.currentUser.name,
      userAvatar: this.currentUser.avatar,
      message,
      timestamp: new Date().toISOString(),
    };

    return newMessage;
  }
}

export const api = new ApiService();
