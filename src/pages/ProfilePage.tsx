import React from 'react';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useTrips } from '../hooks/useTrips';
import Button from '../components/Button';

interface ProfilePageProps {
  onBack: () => void;
}

export default function ProfilePage({ onBack }: ProfilePageProps) {
  const { user } = useAuth();
  const { trips } = useTrips();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/60 mb-4">You must be signed in to view your profile</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  const userTrips = trips.filter(trip => trip.host.id === user.id);
  const joinedTrips = trips.filter(trip => trip.host.id !== user.id); // Mock joined trips

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
        </div>

        {/* Profile Info */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-4xl">{user.avatar}</span>
            <div>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-white/60">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Hosted Trips */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Your Trip Threads</h2>
          {userTrips.length === 0 ? (
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 text-center">
              <p className="text-white/60 mb-4">You haven't started any trip threads yet</p>
              <Button>Start Your First Trip</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userTrips.map((trip) => (
                <div key={trip.id} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2 text-primary-400 mb-1">
                        <MapPin size={14} />
                        <span className="text-sm">{trip.city}</span>
                      </div>
                      <h3 className="font-semibold text-white">{trip.title}</h3>
                    </div>
                    <span className="text-xs px-2 py-1 bg-primary-500/20 text-primary-300 rounded">
                      Host
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <div className="flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>{trip.dates || 'Flexible'}</span>
                    </div>
                    <span>{trip.members}/{trip.capacity} joined</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Joined Trips */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Joined Trips</h2>
          {joinedTrips.length === 0 ? (
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 text-center">
              <p className="text-white/60">You haven't joined any trips yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {joinedTrips.slice(0, 2).map((trip) => (
                <div key={trip.id} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2 text-primary-400 mb-1">
                        <MapPin size={14} />
                        <span className="text-sm">{trip.city}</span>
                      </div>
                      <h3 className="font-semibold text-white">{trip.title}</h3>
                    </div>
                    <span className="text-xs px-2 py-1 bg-accent-500/20 text-accent-300 rounded">
                      Joined
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-white/60">
                    <div className="flex items-center space-x-1">
                      <Calendar size={12} />
                      <span>{trip.dates || 'Flexible'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{trip.host.avatar}</span>
                      <span>{trip.host.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
