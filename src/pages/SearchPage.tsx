import React, { useState } from 'react';
import { ArrowLeft, Filter } from 'lucide-react';
import { useTrips } from '../hooks/useTrips';
import TripCard from '../components/TripCard';
import Button from '../components/Button';

interface SearchPageProps {
  initialQuery?: string;
  onBack: () => void;
  onTripClick: (tripId: string) => void;
}

export default function SearchPage({ initialQuery = '', onBack, onTripClick }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: '',
    dates: '',
    groupSize: '',
    tags: [] as string[],
  });
  
  const { trips, loading } = useTrips(searchQuery);

  const filteredTrips = trips.filter(trip => {
    if (filters.groupSize) {
      const [min, max] = filters.groupSize.split('-').map(Number);
      if (trip.capacity < min || trip.capacity > max) return false;
    }
    return true;
  });

  const popularTags = ['Adventure', 'Food', 'Culture', 'Photography', 'Nature', 'Nightlife'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        {/* Search & Filters */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, trip titles, or hosts..."
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <Filter size={16} />
              <span>Filters</span>
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Group Size
                  </label>
                  <select
                    value={filters.groupSize}
                    onChange={(e) => setFilters(prev => ({ ...prev, groupSize: e.target.value }))}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="" className="bg-dark-800">Any size</option>
                    <option value="2-4" className="bg-dark-800">Small (2-4)</option>
                    <option value="5-6" className="bg-dark-800">Medium (5-6)</option>
                    <option value="7-8" className="bg-dark-800">Large (7-8)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Price Range
                  </label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters(prev => ({ ...prev, priceRange: e.target.value }))}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="" className="bg-dark-800">Any price</option>
                    <option value="0-500" className="bg-dark-800">Under $500</option>
                    <option value="500-1000" className="bg-dark-800">$500-1000</option>
                    <option value="1000+" className="bg-dark-800">$1000+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Dates
                  </label>
                  <select
                    value={filters.dates}
                    onChange={(e) => setFilters(prev => ({ ...prev, dates: e.target.value }))}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="" className="bg-dark-800">Any time</option>
                    <option value="flexible" className="bg-dark-800">Flexible only</option>
                    <option value="fixed" className="bg-dark-800">Fixed dates only</option>
                  </select>
                </div>
              </div>

              {/* Popular Tags */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        setFilters(prev => ({
                          ...prev,
                          tags: prev.tags.includes(tag)
                            ? prev.tags.filter(t => t !== tag)
                            : [...prev.tags, tag]
                        }));
                      }}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        filters.tags.includes(tag)
                          ? 'bg-primary-500 text-white'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">
              {searchQuery ? `Results for "${searchQuery}"` : 'All Trips'}
              <span className="text-white/60 font-normal ml-2">
                ({filteredTrips.length} found)
              </span>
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
                  </div>
                </div>
              ))}
            </div>
          ) : filteredTrips.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-white/60 text-lg mb-4">
                {searchQuery ? `No trips found for "${searchQuery}"` : 'No trips available'}
              </p>
              <Button onClick={() => setSearchQuery('')}>
                Clear search
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  onClick={() => onTripClick(trip.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
