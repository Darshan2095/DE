import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { RoomDetailPage } from './components/pages/RoomDetailPage';
import { FAQPage } from './components/pages/FAQPage';
import { ExplorePage } from './components/pages/ExplorePage';
import { ExploreAreasPage } from './components/pages/ExploreAreasPage';
import { ExplorePropertiesPage } from './components/pages/ExplorePropertiesPage';

export type Room = {
  id: number;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  amenities: string[];
  roomType: string;
  gender: string;
  available: boolean;
  coordinates?: { lat: number; lng: number };
};

export type SavedSearch = {
  id: string;
  name: string;
  filters: {
    searchQuery: string;
    roomType: string;
    gender: string;
    availability: string;
    priceRange: { min: string; max: string };
  };
  createdAt: Date;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties'>('home');
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  
  // Favorites state
  const [favoriteRooms, setFavoriteRooms] = useState<number[]>([]);
  
  // Saved searches state
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  
  // Comparison state
  const [comparisonRooms, setComparisonRooms] = useState<number[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('pgRental_favorites');
    const savedSearchesData = localStorage.getItem('pgRental_savedSearches');
    const savedComparisons = localStorage.getItem('pgRental_comparisons');
    
    if (savedFavorites) {
      setFavoriteRooms(JSON.parse(savedFavorites));
    }
    if (savedSearchesData) {
      setSavedSearches(JSON.parse(savedSearchesData));
    }
    if (savedComparisons) {
      setComparisonRooms(JSON.parse(savedComparisons));
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('pgRental_favorites', JSON.stringify(favoriteRooms));
  }, [favoriteRooms]);

  useEffect(() => {
    localStorage.setItem('pgRental_savedSearches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  useEffect(() => {
    localStorage.setItem('pgRental_comparisons', JSON.stringify(comparisonRooms));
  }, [comparisonRooms]);

  const navigate = (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => {
    setCurrentPage(page);
    if (roomId) setSelectedRoomId(roomId);
    if (location) setSelectedLocation(location);
  };

  // Favorites functions
  const toggleFavorite = (roomId: number) => {
    setFavoriteRooms(prev => 
      prev.includes(roomId) 
        ? prev.filter(id => id !== roomId)
        : [...prev, roomId]
    );
  };

  // Saved searches functions
  const saveSearch = (name: string, filters: SavedSearch['filters']) => {
    const newSearch: SavedSearch = {
      id: Date.now().toString(),
      name,
      filters,
      createdAt: new Date()
    };
    setSavedSearches(prev => [...prev, newSearch]);
  };

  const deleteSavedSearch = (searchId: string) => {
    setSavedSearches(prev => prev.filter(search => search.id !== searchId));
  };

  // Comparison functions
  const addToComparison = (roomId: number) => {
    if (comparisonRooms.length < 4 && !comparisonRooms.includes(roomId)) {
      setComparisonRooms(prev => [...prev, roomId]);
    }
  };

  const removeFromComparison = (roomId: number) => {
    setComparisonRooms(prev => prev.filter(id => id !== roomId));
  };

  const clearComparison = () => {
    setComparisonRooms([]);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header 
        onNavigate={navigate} 
        comparisonCount={comparisonRooms.length}
        currentPage={currentPage}
      />
      <main className="flex-1">
        {currentPage === 'home' ? (
          <HomePage 
            onNavigate={navigate}
            searchLocation={searchLocation}
            onSearchLocationChange={setSearchLocation}
            favoriteRooms={favoriteRooms}
            onToggleFavorite={toggleFavorite}
            onAddToComparison={addToComparison}
            comparisonRooms={comparisonRooms}
          />
        ) : currentPage === 'explore-areas' ? (
          <ExploreAreasPage 
            onNavigate={navigate}
            selectedLocation={selectedLocation}
          />
        ) : currentPage === 'explore-properties' ? (
          <ExplorePropertiesPage 
            onNavigate={navigate}
            favoriteRooms={favoriteRooms}
            onToggleFavorite={toggleFavorite}
            onAddToComparison={addToComparison}
            comparisonRooms={comparisonRooms}
            selectedLocation={selectedLocation}
          />
        ) : currentPage === 'explore' ? (
          <ExplorePage 
            onNavigate={navigate}
            favoriteRooms={favoriteRooms}
            onToggleFavorite={toggleFavorite}
            comparisonRooms={comparisonRooms}
            onAddToComparison={addToComparison}
            onRemoveFromComparison={removeFromComparison}
            onClearComparison={clearComparison}
            initialSearchQuery={searchLocation}
          />
        ) : currentPage === 'faq' ? (
          <FAQPage onNavigate={navigate} />
        ) : (
          <RoomDetailPage 
            roomId={selectedRoomId!}
            onNavigate={navigate}
            favoriteRooms={favoriteRooms}
            onToggleFavorite={toggleFavorite}
            onAddToComparison={addToComparison}
            comparisonRooms={comparisonRooms}
          />
        )}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}