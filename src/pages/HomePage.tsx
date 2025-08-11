import React from 'react';
import { MapPin } from 'lucide-react';
import { useTrips } from '../hooks/useTrips';
import { useGeolocation } from '../hooks/useGeolocation';
import TripCard from '../components/TripCard';
import Button from '../components/Button';

interface HomePageProps {
  onTripClick: (tripId: string) => void;
  onStartTrip: () => void;
}

export default function HomePage({ onTripClick, onStartTrip }: HomePageProps) {
  const { trips, loading } = useTrips();
  const { getCurrentLocation, loading: geoLoading } = useGeolocation();

  const handleBrowseNearMe = () => {
    getCurrentLocation();
    // In a real app, you'd use the coordinates to filter trips
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Hey — tired of friends who'd rather<br />
            alphabetize than board a plane?
          </h1>
          <p className="text-xl lg:text-2xl text-white/80 mb-8 leading-relaxed">
            Find open groups, host your own trip, and travel with strangers who actually want to go.
          </p>
          
          <div className="text-primary-300 mb-8 text-lg font-medium">
            Small groups • Flexible dates • Real people
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto">
            <Button
              size="lg"
              onClick={handleBrowseNearMe}
              disabled={geoLoading}
              className="flex items-center space-x-2"
            >
              <MapPin size={20} />
              <span>{geoLoading ? 'Getting location...' : 'Browse groups near me'}</span>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={onStartTrip}
            >
              Start a Trip Thread (be the OP)
            </Button>
          </div>
        </div>
      </section>

      {/* Suggested Trips */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-white">
              Suggested for you
            </h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white/5 rounded-xl p-6 animate-pulse">
                  <div className="h-48 bg-white/10 rounded-lg mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                    <div className="h-3 bg-white/10 rounded w-1/2"></div>
                    <div className="h-3 bg-white/10 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.slice(0, 6).map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onClick={() => onTripClick(trip.id)}
                />
              ))}
            </div>
          )}

          {!loading && trips.length === 0 && (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">No trips available right now.</p>
              <Button className="mt-4" onClick={onStartTrip}>
                Be the first to start a trip thread!
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
