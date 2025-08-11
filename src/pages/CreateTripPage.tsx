import React, { useState } from 'react';
import { ArrowLeft, Upload } from 'lucide-react';
import { CreateTripData } from '../types';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';

interface CreateTripPageProps {
  onBack: () => void;
  onSuccess: (tripId: string) => void;
}

export default function CreateTripPage({ onBack, onSuccess }: CreateTripPageProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateTripData>({
    city: '',
    title: '',
    dates: '',
    capacity: 4,
    priceEstimate: '',
    description: '',
    tags: [],
    isPublic: true,
  });
  const [tagInput, setTagInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const trip = await api.createTrip(formData);
      onSuccess(trip.id);
    } catch (error) {
      console.error('Failed to create trip:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const handleInputChange = (field: keyof CreateTripData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/60 mb-4">You must be signed in to create a trip</p>
          <Button onClick={onBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <h1 className="text-2xl font-bold text-white mb-6">Start a Trip Thread</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-white mb-2">
                City *
              </label>
              <input
                id="city"
                type="text"
                required
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., Tokyo, Paris, New York"
              />
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-white mb-2">
                Trip Title
              </label>
              <input
                id="title"
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Give your trip a catchy name"
              />
            </div>

            {/* Dates & Capacity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dates" className="block text-sm font-medium text-white mb-2">
                  Dates (optional)
                </label>
                <input
                  id="dates"
                  type="text"
                  value={formData.dates}
                  onChange={(e) => handleInputChange('dates', e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., March 15-20"
                />
              </div>
              <div>
                <label htmlFor="capacity" className="block text-sm font-medium text-white mb-2">
                  Group Size *
                </label>
                <select
                  id="capacity"
                  value={formData.capacity}
                  onChange={(e) => handleInputChange('capacity', parseInt(e.target.value))}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {[2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num} className="bg-dark-800">
                      {num} people
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Price Estimate */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-white mb-2">
                Price Estimate
              </label>
              <input
                id="price"
                type="text"
                value={formData.priceEstimate}
                onChange={(e) => handleInputChange('priceEstimate', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., $500-800 per person"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-white mb-2">
                Description *
              </label>
              <textarea
                id="description"
                required
                rows={4}
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="What's the vibe? What will you do? Who would be a good fit?"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Tags
              </label>
              <div className="flex space-x-2 mb-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Add a tag..."
                />
                <Button type="button" onClick={addTag}>
                  Add
                </Button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="text-primary-300 hover:text-white"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Trip Photo
              </label>
              <div className="border-2 border-dashed border-white/20 rounded-lg p-6 text-center hover:border-white/40 transition-colors">
                <Upload size={24} className="mx-auto text-white/60 mb-2" />
                <p className="text-white/60">Drag & drop or click to upload</p>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleInputChange('photo', e.target.files?.[0])}
                />
              </div>
            </div>

            {/* Privacy */}
            <div>
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.isPublic}
                  onChange={(e) => handleInputChange('isPublic', e.target.checked)}
                  className="w-4 h-4 text-primary-500 border-white/20 rounded focus:ring-primary-500 focus:ring-2"
                />
                <span className="text-white">Make this trip public (others can find and join)</span>
              </label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              fullWidth
              size="lg"
              disabled={loading || !formData.city || !formData.description}
            >
              {loading ? 'Creating Trip...' : 'Start Trip Thread'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
