import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { ArrowLeft, Search, SlidersHorizontal, MapPin, Star, Heart, GitCompare, Wifi, Car, Coffee, Shield, Home } from 'lucide-react';
import { RoomCard } from '../RoomCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { getAllRooms } from '../../data/roomsData';

interface ExplorePropertiesPageProps {
  onNavigate: (page: 'home' | 'room-detail' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  favoriteRooms: number[];
  onToggleFavorite: (roomId: number) => void;
  onAddToComparison: (roomId: number) => void;
  comparisonRooms: number[];
  selectedLocation: string;
}

// Convert detailed room data to display format
const allProperties = getAllRooms().map(room => ({
  id: room.id,
  name: room.name,
  location: room.location,
  price: room.price,
  rating: room.rating,
  reviewCount: room.reviewCount,
  image: room.images[0] || "modern bedroom",
  amenities: room.amenities.slice(0, 4), // Show first 4 amenities
  roomType: room.roomType.toLowerCase(),
  gender: room.gender,
  available: room.available,
  deposit: room.deposit,
  furnishing: room.furnishing
}));

const amenityIcons: Record<string, any> = {
  'WiFi': Wifi,
  'AC': Home,
  'Parking': Car,
  'Food': Coffee,
  'Security': Shield
};

export function ExplorePropertiesPage({ 
  onNavigate, 
  favoriteRooms, 
  onToggleFavorite, 
  onAddToComparison, 
  comparisonRooms,
  selectedLocation 
}: ExplorePropertiesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [filterRoomType, setFilterRoomType] = useState('all');
  const [filterGender, setFilterGender] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Filter properties
  const filteredProperties = allProperties.filter(property => {
    const matchesSearch = property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRoomType = filterRoomType === 'all' || property.roomType === filterRoomType;
    const matchesGender = filterGender === 'all' || property.gender === filterGender;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = property.price;
      switch (priceRange) {
        case 'under-15k':
          matchesPrice = price < 15000;
          break;
        case '15k-20k':
          matchesPrice = price >= 15000 && price <= 20000;
          break;
        case 'above-20k':
          matchesPrice = price > 20000;
          break;
      }
    }
    
    return matchesSearch && matchesRoomType && matchesGender && matchesPrice;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const clearFilters = () => {
    setSearchQuery('');
    setFilterRoomType('all');
    setFilterGender('all');
    setPriceRange('all');
    setSortBy('popularity');
  };

  const activeFiltersCount = [
    filterRoomType !== 'all',
    filterGender !== 'all',
    priceRange !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white sticky top-0 z-20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => onNavigate('explore-areas', undefined, selectedLocation)}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Areas
            </Button>
            <h1 className="font-semibold">Properties</h1>
            <div /> {/* Spacer */}
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4">
        <div className="container mx-auto">
          <h2 className="text-xl font-semibold mb-1">Find Your Perfect PG</h2>
          <p className="text-sm opacity-90">
            {filteredProperties.length} properties available in {selectedLocation}
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border-b sticky top-14 z-10">
        <div className="container mx-auto px-4 py-3">
          {/* Search */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search properties..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10"
            />
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Dialog open={showFilters} onOpenChange={setShowFilters}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="flex-shrink-0">
                  <SlidersHorizontal className="h-4 w-4 mr-1" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="ml-1 text-xs px-1.5 py-0.5">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm">
                <DialogHeader>
                  <DialogTitle>Filter Properties</DialogTitle>
                  <DialogDescription>
                    Customize your search to find the perfect PG accommodation
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Room Type</label>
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
                    <label className="block text-sm font-medium mb-1">Gender</label>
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
                    <label className="block text-sm font-medium mb-1">Price Range</label>
                    <Select value={priceRange} onValueChange={setPriceRange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="under-15k">Under ₹15,000</SelectItem>
                        <SelectItem value="15k-20k">₹15,000 - ₹20,000</SelectItem>
                        <SelectItem value="above-20k">Above ₹20,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" onClick={clearFilters} className="flex-1">
                      Clear
                    </Button>
                    <Button size="sm" onClick={() => setShowFilters(false)} className="flex-1">
                      Apply
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-auto min-w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Properties List */}
      <div className="container mx-auto px-4 py-4">
        {sortedProperties.length === 0 ? (
          <div className="text-center py-12">
            <div className="mb-4">
              <Home className="h-12 w-12 mx-auto text-muted-foreground/50" />
            </div>
            <h3 className="font-medium mb-2">No properties found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search or filters
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedProperties.map((property) => (
              <Card key={property.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex">
                    {/* Image */}
                    <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 relative">
                      <ImageWithFallback
                        src={property.image}
                        alt={property.name}
                        className="w-full h-full object-cover"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-1 right-1 h-6 w-6 p-0 bg-white/80 hover:bg-white"
                        onClick={() => onToggleFavorite(property.id)}
                      >
                        <Heart 
                          className={`h-3 w-3 ${
                            favoriteRooms.includes(property.id) 
                              ? 'fill-red-500 text-red-500' 
                              : 'text-gray-600'
                          }`} 
                        />
                      </Button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-medium text-sm line-clamp-1">{property.name}</h3>
                          <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                            <MapPin className="h-3 w-3 mr-1" />
                            <span>{property.location}</span>
                          </div>
                        </div>
                        <div className="text-right ml-2">
                          <div className="font-semibold text-sm">₹{property.price.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">per month</div>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex items-center gap-1 mb-2">
                        {property.amenities.slice(0, 3).map((amenity) => {
                          const IconComponent = amenityIcons[amenity] || Home;
                          return (
                            <div key={amenity} className="flex items-center bg-muted/60 px-1.5 py-0.5 rounded text-xs">
                              <IconComponent className="h-3 w-3 mr-0.5" />
                              <span>{amenity}</span>
                            </div>
                          );
                        })}
                        {property.amenities.length > 3 && (
                          <div className="bg-muted/60 px-1.5 py-0.5 rounded text-xs">
                            +{property.amenities.length - 3}
                          </div>
                        )}
                      </div>

                      {/* Details Row */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs">
                          <div className="flex items-center gap-0.5">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{property.rating}</span>
                          </div>
                          <Badge variant="outline" className="text-xs px-1.5 py-0 h-5">
                            {property.roomType}
                          </Badge>
                          <Badge variant={property.available ? "default" : "secondary"} className="text-xs px-1.5 py-0 h-5">
                            {property.available ? "Available" : "Not Available"}
                          </Badge>
                        </div>
                        
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onAddToComparison(property.id)}
                            disabled={comparisonRooms.includes(property.id) || comparisonRooms.length >= 4}
                            className="h-7 px-2"
                          >
                            <GitCompare className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm"
                            onClick={() => onNavigate('room-detail', property.id)}
                            className="h-7 px-3"
                          >
                            View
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

        {/* Load More Button */}
        {sortedProperties.length > 0 && (
          <div className="text-center mt-6 py-4">
            <Button variant="outline" className="w-full max-w-xs">
              Load More Properties
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}