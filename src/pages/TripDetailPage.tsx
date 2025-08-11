import React, { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Users, MapPin, DollarSign, X } from 'lucide-react';
import { Trip } from '../types';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import Chat from '../components/Chat';

interface TripDetailPageProps {
  tripId: string;
  onBack: () => void;
}

export default function TripDetailPage({ tripId, onBack }: TripDetailPageProps) {
  const { user } = useAuth();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const loadTrip = async () => {
      try {
        const data = await api.getTripById(tripId);
        setTrip(data);
      } catch (error) {
        console.error('Failed to load trip:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTrip();
  }, [tripId]);

  const handleJoinTrip = async () => {
    if (!user || !trip) return;
    
    setJoining(true);
    try {
      await api.joinTrip(trip.id);
      setTrip(prev => prev ? { ...prev, members: prev.members + 1 } : null);
      setShowChat(true);
    } catch (error) {
      console.error('Failed to join trip:', error);
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center justify-center">
        <div className="text-white">Loading trip details...</div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/60 mb-4">Trip not found</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            {trip.photo && (
              <div className="w-full h-64 lg:h-80 rounded-xl overflow-hidden">
                <img
                  src={trip.photo}
                  alt={trip.city}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Trip Info */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 text-primary-400 mb-2">
                    <MapPin size={18} />
                    <span className="font-medium">{trip.city}</span>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
                    {trip.title}
                  </h1>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{trip.host.avatar}</span>
                  <div className="text-right">
                    <div className="text-white font-medium">{trip.host.name}</div>
                    <div className="text-white/60 text-sm">Host</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center space-x-2 text-white/80">
                  <Calendar size={16} />
                  <span className="text-sm">{trip.dates || 'Flexible dates'}</span>
                </div>
                <div className="flex items-center space-x-2 text-white/80">
                  <Users size={16} />
                  <span className="text-sm">{trip.members}/{trip.capacity} members</span>
                </div>
                {trip.priceEstimate && (
                  <div className="flex items-center space-x-2 text-primary-400">
                    <DollarSign size={16} />
                    <span className="text-sm font-medium">{trip.priceEstimate}</span>
                  </div>
                )}
              </div>

              {trip.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {trip.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="prose prose-invert max-w-none">
                <p className="text-white/80 leading-relaxed whitespace-pre-wrap">
                  {trip.description}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Join Button */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
              {user ? (
                <div className="space-y-4">
                  <Button
                    fullWidth
                    onClick={handleJoinTrip}
                    disabled={trip.members >= trip.capacity || joining}
                  >
                    {joining ? 'Joining...' : trip.members >= trip.capacity ? 'Trip Full' : 'Join & Reserve Spot'}
                  </Button>
                  <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => setShowChat(true)}
                  >
                    View Group Chat
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-white/80 mb-4">Sign in to join this trip</p>
                  <Button fullWidth>Sign In</Button>
                </div>
              )}
            </div>

            {/* Chat Preview - Desktop */}
            <div className="hidden lg:block bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
              <div className="p-4 border-b border-white/10">
                <h3 className="font-semibold text-white">Group Chat</h3>
              </div>
              <div className="h-96">
                <Chat tripId={trip.id} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-dark-900">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <h3 className="font-semibold text-white">Group Chat</h3>
                <button
                  onClick={() => setShowChat(false)}
                  className="p-2 text-white/60 hover:text-white"
                  aria-label="Close chat"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1">
                <Chat tripId={trip.id} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
