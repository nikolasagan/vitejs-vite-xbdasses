import React from 'react';
import { Calendar, Users, MapPin } from 'lucide-react';
import { Trip } from '../types';
import Button from './Button';

interface TripCardProps {
  trip: Trip;
  onClick?: () => void;
}

export default function TripCard({ trip, onClick }: TripCardProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer group">
      <div onClick={onClick} className="space-y-4">
        {trip.photo && (
          <div className="w-full h-48 rounded-lg overflow-hidden">
            <img
              src={trip.photo}
              alt={trip.city}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 text-primary-400 mb-2">
              <MapPin size={16} />
              <span className="text-sm font-medium">{trip.city}</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-300 transition-colors">
              {trip.title}
            </h3>
          </div>
          <div className="flex items-center space-x-2 flex-shrink-0">
            <span className="text-lg">{trip.host.avatar}</span>
            <span className="text-sm text-white/80">{trip.host.name}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-white/60">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{trip.dates || 'Flexible'}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users size={14} />
              <span>{trip.members}/{trip.capacity} joined</span>
            </div>
          </div>
          {trip.priceEstimate && (
            <span className="text-primary-400 font-medium">{trip.priceEstimate}</span>
          )}
        </div>

        {trip.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {trip.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-white/10 text-white/80 rounded-full text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className="text-white/80 text-sm line-clamp-2">
          {trip.description}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <Button 
          variant="primary" 
          fullWidth
          disabled={trip.members >= trip.capacity}
        >
          {trip.members >= trip.capacity ? 'Full' : 'Join chat & reserve spot'}
        </Button>
      </div>
    </div>
  );
}
