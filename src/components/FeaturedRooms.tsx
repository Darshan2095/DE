import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, MapPin, Wifi, Car, Coffee, Shield, Eye, Heart, IndianRupee, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { toast } from 'sonner';

const featuredRooms = [
  {
    id: 1,
    name: "Premium Single Room - Koramangala",
    location: "Koramangala, Bangalore",
    price: 18000,
    rating: 4.8,
    reviews: 24,
    image: "modern bedroom single",
    amenities: ["WiFi", "AC", "Parking", "Food"],
    featured: true,
    discount: 15
  },
  {
    id: 2,
    name: "Double Sharing - Whitefield",
    location: "Whitefield, Bangalore",
    price: 12000,
    rating: 4.6,
    reviews: 18,
    image: "shared bedroom modern",
    amenities: ["WiFi", "Laundry", "Security", "Food"],
    featured: true,
    discount: 10
  },
  {
    id: 3,
    name: "Luxury Studio - HSR Layout",
    location: "HSR Layout, Bangalore",
    price: 22000,
    rating: 4.9,
    reviews: 31,
    image: "luxury studio apartment",
    amenities: ["WiFi", "AC", "Gym", "Food"],
    featured: true,
    discount: 20
  }
];

interface FeaturedRoomsProps {
  onNavigate: (page: string, roomId?: number) => void;
  user?: any;
}

export function FeaturedRooms({ onNavigate, user }: FeaturedRoomsProps) {
  const [favorites, setFavorites] = useState<number[]>(user?.favorites || []);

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

  return (
    <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Featured Properties</Badge>
          <h2 className="text-4xl mb-4">Handpicked for You</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Discover our most popular PG accommodations with the best amenities, 
            prime locations, and unbeatable value for money.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredRooms.map((room) => (
            <Card key={room.id} className="overflow-hidden hover:shadow-2xl transition-all duration-500 group border-0 bg-card/80 backdrop-blur-sm">
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src=""
                  alt={room.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  <Badge className="bg-gradient-to-r from-pink-500 to-red-500 text-white border-0">
                    Featured
                  </Badge>
                  {room.discount && (
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0">
                      {room.discount}% OFF
                    </Badge>
                  )}
                </div>

                {/* Rating and favorite */}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <div className="bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{room.rating}</span>
                  </div>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-8 w-8 bg-background/95 backdrop-blur-sm border-0"
                    onClick={() => toggleFavorite(room.id)}
                  >
                    <Heart className={`h-4 w-4 ${favorites.includes(room.id) ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                  </Button>
                </div>

                {/* Quick info overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-background/95 backdrop-blur-sm rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <IndianRupee className="h-4 w-4 text-primary" />
                        <span className="font-semibold">₹{room.price.toLocaleString()}</span>
                        <span className="text-xs text-muted-foreground">/month</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {room.reviews} reviews
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="mb-3 line-clamp-2">{room.name}</h3>
                
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="text-sm">{room.location}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {room.amenities.map((amenity) => (
                    <Badge key={amenity} variant="outline" className="text-xs">
                      {amenity === 'WiFi' && <Wifi className="h-3 w-3 mr-1" />}
                      {amenity === 'Parking' && <Car className="h-3 w-3 mr-1" />}
                      {amenity === 'Food' && <Coffee className="h-3 w-3 mr-1" />}
                      {amenity === 'Security' && <Shield className="h-3 w-3 mr-1" />}
                      {amenity}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <Button 
                    variant="outline" 
                    className="flex-1 group/btn"
                    onClick={() => onNavigate('room-detail', room.id)}
                  >
                    <Eye className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    View Details
                  </Button>
                  <Button 
                    className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80"
                    onClick={() => onNavigate('room-detail', room.id)}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8" onClick={() => onNavigate('home')}>
            <Users className="h-4 w-4 mr-2" />
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}