import { useState } from 'react';
import { getAllRooms } from '../../data/roomsData';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { RoomCard } from '../RoomCard';
import { PropertyMap } from '../PropertyMap';

import { PropertyComparison } from '../PropertyComparison';
import { Search, SlidersHorizontal, Grid3X3, List, MapPin, Map, Heart, GitCompare } from 'lucide-react';


// Convert detailed room data to basic room format for compatibility
const allRooms = getAllRooms().map(room => ({
  id: room.id,
  name: room.name,
  location: room.location,
  price: room.price,
  rating: room.rating,
  reviewCount: room.reviewCount,
  image: room.images[0] || "modern bedroom",
  amenities: room.amenities,
  roomType: room.roomType.toLowerCase(),
  gender: room.gender,
  available: room.available
}));

interface ExplorePageProps {
  onNavigate: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  favoriteRooms: number[];
  onToggleFavorite: (roomId: number) => void;
  comparisonRooms: number[];
  onAddToComparison: (roomId: number) => void;
  onRemoveFromComparison: (roomId: number) => void;
  onClearComparison: () => void;
  initialSearchQuery?: string;
}

export function ExplorePage({ 
  onNavigate, 
  favoriteRooms, 
  onToggleFavorite, 
  comparisonRooms,
  onAddToComparison,
  onRemoveFromComparison,
  onClearComparison,
  initialSearchQuery = ''
}: ExplorePageProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [displayMode, setDisplayMode] = useState<'properties' | 'map' | 'saved' | 'comparison'>('properties');
  const [sortBy, setSortBy] = useState('rating');
  const [filterRoomType, setFilterRoomType] = useState('all');
  const [filterGender, setFilterGender] = useState('all');
  const [filterAvailability, setFilterAvailability] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort rooms
  const filteredAndSortedRooms = allRooms
    .filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           room.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRoomType = filterRoomType === 'all' || room.roomType === filterRoomType;
      const matchesGender = filterGender === 'all' || room.gender === filterGender;
      const matchesAvailability = filterAvailability === 'all' || 
                                  (filterAvailability === 'available' && room.available) ||
                                  (filterAvailability === 'unavailable' && !room.available);
      const matchesPriceMin = !priceRange.min || room.price >= parseInt(priceRange.min);
      const matchesPriceMax = !priceRange.max || room.price <= parseInt(priceRange.max);
      
      return matchesSearch && matchesRoomType && matchesGender && matchesAvailability && 
             matchesPriceMin && matchesPriceMax;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviewCount - a.reviewCount;
        default:
          return 0;
      }
    });

  const clearFilters = () => {
    setSearchQuery('');
    setFilterRoomType('all');
    setFilterGender('all');
    setFilterAvailability('all');
    setPriceRange({ min: '', max: '' });
    setSortBy('rating');
  };



  const activeFiltersCount = [
    searchQuery !== '',
    filterRoomType !== 'all',
    filterGender !== 'all',
    filterAvailability !== 'all',
    priceRange.min !== '' || priceRange.max !== ''
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Explore All Properties</h1>
              <p className="text-muted-foreground">
                Discover the perfect accommodation from our complete collection of PG rooms
              </p>
            </div>
            {comparisonRooms.length > 0 && (
              <Badge variant="outline" className="flex items-center gap-2">
                <GitCompare className="h-4 w-4" />
                {comparisonRooms.length} selected for comparison
              </Badge>
            )}
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={displayMode} onValueChange={(value) => setDisplayMode(value as any)} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="properties" className="flex items-center gap-2">
              <Grid3X3 className="h-4 w-4" />
              Properties
            </TabsTrigger>
            <TabsTrigger value="map" className="flex items-center gap-2">
              <Map className="h-4 w-4" />
              Map View
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Favorites ({favoriteRooms.length})
            </TabsTrigger>
            <TabsTrigger value="comparison" className="flex items-center gap-2">
              <GitCompare className="h-4 w-4" />
              Compare ({comparisonRooms.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="properties" className="space-y-6">
            {/* Search and View Controls */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by property name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Controls */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="ml-1">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="reviews">Most Reviewed</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>



            {/* Filters Panel */}
            {showFilters && (
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Room Type</label>
                      <Select value={filterRoomType} onValueChange={setFilterRoomType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="single">Single</SelectItem>
                          <SelectItem value="double">Double</SelectItem>
                          <SelectItem value="triple">Triple</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Gender</label>
                      <Select value={filterGender} onValueChange={setFilterGender}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="Male">Male</SelectItem>
                          <SelectItem value="Female">Female</SelectItem>
                          <SelectItem value="Unisex">Unisex</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Availability</label>
                      <Select value={filterAvailability} onValueChange={setFilterAvailability}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="unavailable">Unavailable</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Min Price</label>
                      <Input
                        type="number"
                        placeholder="₹ Min"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-2">Max Price</label>
                      <Input
                        type="number"
                        placeholder="₹ Max"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                      />
                    </div>
                  </div>

                  {activeFiltersCount > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <Button variant="outline" size="sm" onClick={clearFilters}>
                        Clear All Filters
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Results Info */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredAndSortedRooms.length} of {allRooms.length} properties
                </p>
              </div>
            </div>

            {/* Room Display */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedRooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    onViewDetails={() => onNavigate('room-detail', room.id)}
                    favoriteRooms={favoriteRooms}
                    onToggleFavorite={onToggleFavorite}
                    onAddToComparison={onAddToComparison}
                    comparisonRooms={comparisonRooms}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAndSortedRooms.map((room) => (
                  <Card key={room.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="md:w-48 h-32 bg-muted rounded-lg flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg">{room.name}</h3>
                            <div className="text-right">
                              <div className="text-xl">₹{room.price.toLocaleString()}</div>
                              <div className="text-sm text-muted-foreground">per month</div>
                            </div>
                          </div>
                          <div className="flex items-center text-muted-foreground mb-2">
                            <MapPin className="h-4 w-4 mr-1" />
                            <span className="text-sm">{room.location}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {room.amenities.slice(0, 4).map((amenity) => (
                              <Badge key={amenity} variant="secondary" className="text-xs">
                                {amenity}
                              </Badge>
                            ))}
                            {room.amenities.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{room.amenities.length - 4} more
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>Rating: {room.rating}/5</span>
                              <span>{room.reviewCount} reviews</span>
                              <Badge variant={room.available ? "default" : "secondary"}>
                                {room.available ? "Available" : "Not Available"}
                              </Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onToggleFavorite(room.id)}
                                className={favoriteRooms.includes(room.id) ? 'text-red-500' : ''}
                              >
                                ❤
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => onAddToComparison(room.id)}
                                disabled={comparisonRooms.includes(room.id) || comparisonRooms.length >= 4}
                              >
                                Compare
                              </Button>
                              <Button 
                                size="sm"
                                onClick={() => onNavigate('room-detail', room.id)}
                              >
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* No Results */}
            {filteredAndSortedRooms.length === 0 && (
              <div className="text-center py-12">
                <h3 className="mb-2">No properties found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search criteria or filters
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="map">
            <PropertyMap
              rooms={filteredAndSortedRooms}
              onRoomClick={(roomId) => onNavigate('room-detail', roomId)}
              favoriteRooms={favoriteRooms}
              onToggleFavorite={onToggleFavorite}
              onAddToComparison={onAddToComparison}
              comparisonRooms={comparisonRooms}
            />
          </TabsContent>

          <TabsContent value="saved">
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl mb-2">Your Favorite Properties</h2>
                <p className="text-muted-foreground">
                  Properties you've saved for easy access
                </p>
              </div>
              
              {favoriteRooms.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="mb-2">No favorites yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start browsing properties and click the heart icon to save your favorites
                  </p>
                  <Button onClick={() => setDisplayMode('properties')}>
                    Browse Properties
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allRooms
                    .filter(room => favoriteRooms.includes(room.id))
                    .map((room) => (
                      <RoomCard
                        key={room.id}
                        room={room}
                        onViewDetails={() => onNavigate('room-detail', room.id)}
                        favoriteRooms={favoriteRooms}
                        onToggleFavorite={onToggleFavorite}
                        onAddToComparison={onAddToComparison}
                        comparisonRooms={comparisonRooms}
                      />
                    ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="comparison">
            <PropertyComparison
              comparisonRooms={comparisonRooms}
              rooms={allRooms}
              onRemoveFromComparison={onRemoveFromComparison}
              onClearComparison={onClearComparison}
              onNavigateToRoom={(roomId) => onNavigate('room-detail', roomId)}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}