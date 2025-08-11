import React, { useState } from 'react';
import { AuthProvider } from './hooks/useAuth';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import TripDetailPage from './pages/TripDetailPage';
import CreateTripPage from './pages/CreateTripPage';
import ProfilePage from './pages/ProfilePage';
import SearchPage from './pages/SearchPage';

type Page = 'home' | 'trip' | 'create' | 'profile' | 'search';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentTripId, setCurrentTripId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const navigateTo = (page: Page, tripId?: string, query?: string) => {
    setCurrentPage(page);
    if (tripId) setCurrentTripId(tripId);
    if (query) setSearchQuery(query);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onTripClick={(id) => navigateTo('trip', id)}
            onStartTrip={() => navigateTo('create')}
          />
        );
      case 'trip':
        return (
          <TripDetailPage
            tripId={currentTripId}
            onBack={() => navigateTo('home')}
          />
        );
      case 'create':
        return (
          <CreateTripPage
            onBack={() => navigateTo('home')}
            onSuccess={(id) => navigateTo('trip', id)}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            onBack={() => navigateTo('home')}
          />
        );
      case 'search':
        return (
          <SearchPage
            initialQuery={searchQuery}
            onBack={() => navigateTo('home')}
            onTripClick={(id) => navigateTo('trip', id)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Header
          onSearch={(query) => navigateTo('search', '', query)}
          onStartTrip={() => navigateTo('create')}
        />
        {renderPage()}
      </div>
    </AuthProvider>
  );
}

export default App;
