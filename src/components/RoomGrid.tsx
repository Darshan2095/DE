import { useState, useMemo } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, MapPin, Wifi, Car, Coffee, Shield, Users, Eye, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface RoomGridProps {
  filters: any;
  onNavigate: (page: string, roomId?: number) => void;
  user?: any;
}

const allRooms = [
  {
    id: 1,
    name: "Premium Single Room - Koramangala",
    location: "Koramangala",
    price: 18000,
    rating: 4.8,
    reviews: 24,
    image: "modern bedroom single",
    amenities: ["WiFi", "AC", "Parking", "Food"],
    roomType: "single",
    gender: "male"
  },
  {
    id: 2,
    name: "Double Sharing - Whitefield",
    location: "Whitefield",
    price: 12000,
    rating: 4.6,
    reviews: 18,
    image: "shared bedroom modern",
    amenities: ["WiFi", "Laundry", "Security", "Food"],
    roomType: "double",
    gender: "female"
  },
  {
    id: 3,
    name: "Luxury Studio - HSR Layout",
    location: "HSR Layout",
    price: 22000,
    rating: 4.9,
    reviews: 31,
    image: "luxury studio apartment",
    amenities: ["WiFi", "AC", "Gym", "Food"],
    roomType: "single",
    gender: "unisex"
  },
  {
    id: 4,
    name: "Triple Sharing - Indiranagar",
    location: "Indiranagar",
    price: 9000,
    rating: 4.4,
    reviews: 15,
    image: "triple sharing room",
    amenities: ["WiFi", "Food", "Laundry", "Security"],
    roomType: "triple",
    gender: "male"
  },
  {
    id: 5,
    name: "Cozy Single - BTM Layout",
    location: "BTM Layout",
    price: 15000,
    rating: 4.7,
    reviews: 22,
    image: "cozy single room",
    amenities: ["WiFi", "AC", "Food", "Housekeeping"],
    roomType: "single",
    gender: "female"
  },
  {
    id: 6,
    name: "Executive Double - Electronic City",
    location: "Electronic City",
    price: 14000,
    rating: 4.5,
    reviews: 19,
    image: "executive double room",
    amenities: ["WiFi", "AC", "Parking", "Food", "Gym"],
    roomType: "double",
    gender: "unisex"
  },
  {
    id: 7,
    name: "Budget Triple - Marathahalli",
    location: "Marathahalli",
    price: 8500,
    rating: 4.2,
    reviews: 12,
    image: "budget triple room",
    amenities: ["WiFi", "Food", "Security"],
    roomType: "triple",
    gender: "male"
  },
  {
    id: 8,
    name: "Premium Double - JP Nagar",
    location: "JP Nagar",
    price: 16000,
    rating: 4.6,
    reviews: 28,
    image: "premium double room",
    amenities: ["WiFi", "AC", "Food", "Laundry", "TV"],
    roomType: "double",
    gender: "female"
  }
];

export function RoomGrid({ filters, onNavigate, user }: RoomGridProps) {
  const [favorites, setFavorites] = useState<number[]>(user?.favorites || []);

  const filteredRooms = useMemo(() => {
    return allRooms.filter(room => {
      if (filters.location && !room.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      if (room.price < filters.priceRange[0] || room.price > filters.priceRange[1]) {
        return false;
      }
      if (filters.roomType && room.roomType !== filters.roomType) {
        return false;
      }
      if (filters.amenities.length > 0 && !filters.amenities.every((amenity: string) => room.amenities.includes(amenity))) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const toggleFavorite = (roomId: number) => {
    if (!user) {
      toast.error('Please login to save favorites');
      onNavigate('login');
      return;
    }
    
    setFavorites(prev => 
      prev.includes(roomId) 
        ? prev.filter(id => id !== roomId)
        : [...prev, roomId]
    );

    toast.success(favorites.includes(roomId) ? 'Removed from favorites' : 'Added to favorites');
  };

  const getGenderBadgeColor = (gender: string) => {
    switch (gender) {
      case 'male': return 'bg-blue-100 text-blue-800';
      case 'female': return 'bg-pink-100 text-pink-800';
      default: return 'bg-green-100 text-green-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2>Available Rooms ({filteredRooms.length})</h2>
        <div className="text-sm text-muted-foreground">
          Showing {filteredRooms.length} of {allRooms.length} properties
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRooms.map((room) => (
          <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative">
              <ImageWithFallback
                src=""
                alt={room.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3">
                <Badge className={`${getGenderBadgeColor(room.gender)} capitalize`}>
                  {room.gender}
                </Badge>
              </div>
              <div className="absolute top-3 right-3 flex space-x-2">
                <Button
                  variant="secondary"
                  size="icon"
                  className="h-8 w-8 bg-background/90 backdrop-blur"
                  onClick={() => toggleFavorite(room.id)}
                >
                  <Heart className={`h-4 w-4 ${favorites.includes(room.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
              </div>
              <div className="absolute bottom-3 left-3 bg-background/90 backdrop-blur px-2 py-1 rounded-md">
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs">{room.rating}</span>
                  <span className="text-xs text-muted-foreground">({room.reviews})</span>
                </div>
              </div>
            </div>

            <CardContent className="p-4">
              <h3 className="mb-2 line-clamp-2">{room.name}</h3>
              <div className="flex items-center text-muted-foreground mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">{room.location}</span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xl">₹{room.price.toLocaleString()}</span>
                  <span className="text-muted-foreground text-sm">/month</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Users className="h-4 w-4 mr-1" />
                  {room.roomType}
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {room.amenities.slice(0, 4).map((amenity) => (
                  <Badge key={amenity} variant="outline" className="text-xs">
                    {amenity === 'WiFi' && <Wifi className="h-3 w-3 mr-1" />}
                    {amenity === 'Parking' && <Car className="h-3 w-3 mr-1" />}
                    {amenity === 'Food' && <Coffee className="h-3 w-3 mr-1" />}
                    {amenity === 'Security' && <Shield className="h-3 w-3 mr-1" />}
                    {amenity}
                  </Badge>
                ))}
                {room.amenities.length > 4 && (
                  <Badge variant="outline" className="text-xs">
                    +{room.amenities.length - 4} more
                  </Badge>
                )}
              </div>

              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => onNavigate('room-detail', room.id)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                <Button 
                  className="flex-1"
                  onClick={() => onNavigate('room-detail', room.id)}
                >
                  Contact
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🏠</div>
          <h3 className="mb-2">No rooms found</h3>
          <p className="text-muted-foreground">Try adjusting your filters to see more results</p>
        </div>
      )}
    </div>
  );
}