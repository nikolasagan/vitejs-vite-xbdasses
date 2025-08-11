import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Button from './Button';
import Modal from './Modal';
import AuthPage from '../pages/AuthPage';

interface HeaderProps {
  onSearch?: (query: string) => void;
  onStartTrip?: () => void;
}

export default function Header({ onSearch, onStartTrip }: HeaderProps) {
  const { user, logout } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
  };

  return (
    <>
      <header className="bg-dark-900/95 backdrop-blur-sm border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-white">
                TravelThreads
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Search */}
              <form onSubmit={handleSearch} className="relative">
                <div className="flex items-center space-x-2">
                  <Search size={18} className="text-white/60" />
                  <input
                    type="text"
                    placeholder="Search trips..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    aria-label="Search trips"
                  />
                </div>
              </form>

              {user ? (
                <div className="flex items-center space-x-4">
                  <Button variant="secondary" onClick={onStartTrip}>
                    Start a Trip Thread (be the OP)
                  </Button>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-white/80">{user.avatar}</span>
                    <span className="text-sm text-white">{user.name}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={logout}>
                    Log Out
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setAuthMode('signup');
                      setShowAuthModal(true);
                    }}
                  >
                    Sign Up
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setAuthMode('login');
                      setShowAuthModal(true);
                    }}
                  >
                    Log In
                  </Button>
                  <Button variant="secondary" onClick={onStartTrip}>
                    Start a Trip Thread (be the OP)
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 text-white hover:bg-white/10 rounded-lg"
                aria-label="Toggle mobile menu"
              >
                {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {showMobileMenu && (
            <div className="md:hidden py-4 border-t border-white/10">
              <div className="space-y-4">
                <form onSubmit={handleSearch} className="relative">
                  <div className="flex items-center space-x-2">
                    <Search size={18} className="text-white/60" />
                    <input
                      type="text"
                      placeholder="Search trips..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </form>

                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-white">
                      <span>{user.avatar}</span>
                      <span>{user.name}</span>
                    </div>
                    <Button variant="secondary" fullWidth onClick={onStartTrip}>
                      Start a Trip Thread (be the OP)
                    </Button>
                    <Button variant="ghost" fullWidth onClick={logout}>
                      Log Out
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => {
                        setAuthMode('signup');
                        setShowAuthModal(true);
                        setShowMobileMenu(false);
                      }}
                    >
                      Sign Up
                    </Button>
                    <Button
                      variant="ghost"
                      fullWidth
                      onClick={() => {
                        setAuthMode('login');
                        setShowAuthModal(true);
                        setShowMobileMenu(false);
                      }}
                    >
                      Log In
                    </Button>
                    <Button variant="secondary" fullWidth onClick={onStartTrip}>
                      Start a Trip Thread (be the OP)
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <Modal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title={authMode === 'login' ? 'Log In' : 'Sign Up'}
      >
        <AuthPage mode={authMode} onSuccess={handleAuthSuccess} />
      </Modal>
    </>
  );
}
