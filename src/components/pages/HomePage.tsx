import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { RoomCard } from '../RoomCard';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Search, 
  MapPin, 
  Home, 
  ListPlus, 
  Settings, 
  Heart, 
  ChevronRight,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Clock
} from 'lucide-react';
import { getAllRooms } from '../../data/roomsData';

// Convert detailed room data to basic room format for compatibility
const rooms = getAllRooms().map(room => ({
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
  available: room.available
}));

interface HomePageProps {
  onNavigate: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  searchLocation: string;
  onSearchLocationChange: (location: string) => void;
  favoriteRooms: number[];
  onToggleFavorite: (roomId: number) => void;
  onAddToComparison: (roomId: number) => void;
  comparisonRooms: number[];
}

export function HomePage({ 
  onNavigate, 
  searchLocation, 
  onSearchLocationChange, 
  favoriteRooms, 
  onToggleFavorite, 
  onAddToComparison, 
  comparisonRooms 
}: HomePageProps) {
  const [localSearch, setLocalSearch] = useState(searchLocation);

  const handleSearch = () => {
    onSearchLocationChange(localSearch);
    onNavigate('explore');
  };

  const featuredRooms = rooms.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[400px] md:h-[500px] bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `linear-gradient(rgba(102, 140, 222, 0.8), rgba(84, 128, 225, 0.6)), url('https://websiteupload.s3.ap-south-1.amazonaws.com/media/2024/07/6617bb86d89551.webp')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Find Your Perfect PG Home
          </h1>
          <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Discover comfortable, verified accommodations with modern amenities and flexible terms
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2 bg-white p-2 rounded-lg shadow-lg">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  placeholder="Search by location, area, or landmark..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="pl-12 border-0 focus-visible:ring-0 text-gray-900 placeholder:text-gray-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button 
                onClick={handleSearch}
                className="bg-primary hover:bg-primary/90 px-6"
              >
                <Search className="h-5 w-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl mb-4">Featured Properties</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Handpicked accommodations that offer the best value, location, and amenities for your comfort
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {featuredRooms.map((room) => (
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

          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => onNavigate('explore')}
              className="group border-primary text-primary hover:bg-primary hover:text-white"
            >
              View All Properties
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose PG Finder */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl mb-4 text-foreground">Why Choose PG Finder</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We're committed to making your PG search and living experience seamless, secure, and satisfying
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Verified Properties */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                  </div>
                </div>
                <h3 className="text-xl mb-4 text-foreground">Verified Properties</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every property is personally verified by our team to ensure quality, safety, and authenticity before listing.
                </p>
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-sm text-green-600 font-medium">100% Verification Rate</span>
                </div>
              </CardContent>
            </Card>

            {/* Trusted Community */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-10 w-10 text-blue-600" />
                  </div>
                </div>
                <h3 className="text-xl mb-4 text-foreground">Trusted Community</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Join a trusted network of verified tenants and landlords with reviews and ratings for complete rental transparency.
                </p>
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-sm text-blue-600 font-medium">50,000+ Happy Users</span>
                </div>
              </CardContent>
            </Card>

            {/* 24/7 Support */}
            <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Clock className="h-10 w-10 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-xl mb-4 text-foreground">24/7 Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Round-the-clock customer support to help you with bookings, services, or any queries you may have.
                </p>
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-sm text-orange-600 font-medium">Always Available</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-2xl text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Verified Properties</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Happy Tenants</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl text-primary">4.8★</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Search for Your Dream PG */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl">
                Smart Search for Your <span className="text-primary">Dream PG</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Use our advanced filters to find PG accommodations that match your exact preferences. 
                Filter by location, budget, amenities, gender preference, and room type to discover your perfect home.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Advanced location-based search with map integration</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Real-time availability updates and instant notifications</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Save favorites and compare multiple properties</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Smart recommendations based on your preferences</span>
                </div>
              </div>
              <Button 
                onClick={() => onNavigate('explore')}
                className="bg-primary hover:bg-primary/90" 
                size="lg"
              >
                <Search className="mr-2 h-5 w-5" />
                Start Your Search
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1715866715756-40d1f973bf98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBzZWFyY2hpbmclMjBvbmxpbmUlMjBwcm9wZXJ0eXxlbnwxfHx8fDE3NTk0OTQ3NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Person searching for properties online"
                className="w-full h-80 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* List Your Property, Reach More Tenants */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1692909253271-c106dd5905e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMG93bmVyJTIwbGFuZGxvcmR8ZW58MXx8fHwxNzU5NDk0NzYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Property owner managing listings"
                className="w-full h-80 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-2xl md:text-3xl">
                List Your Property, <span className="text-primary">Reach More Tenants</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Join thousands of successful property owners who use our platform to showcase their PG accommodations 
                and connect with quality tenants. Maximize your occupancy with our proven system.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Free property listing with premium marketing features</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Professional photography and virtual tour support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Tenant screening and verification tools</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Comprehensive rental management dashboard</span>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-white" 
                size="lg"
              >
                <ListPlus className="mr-2 h-5 w-5" />
                List Your Property
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Services At Your Doorstep */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl">
                Essential Services <span className="text-primary">At Your Doorstep</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Access trusted local service providers for cleaning, maintenance, repairs, and more. 
                All services are location-verified and require secure login for booking convenience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Professional cleaning and housekeeping services</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">AC, plumbing, and electrical repair specialists</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Location-based service provider matching</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">Secure booking with user authentication</span>
                </div>
              </div>
              <Button 
                onClick={() => onNavigate('faq')}
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-white" 
                size="lg"
              >
                <Settings className="mr-2 h-5 w-5" />
                Explore Services
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1512532019-3bdca31ba6ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbmluZyUyMHNlcnZpY2UlMjBtYWludGVuYW5jZXxlbnwxfHx8fDE3NTk0OTQ3NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cleaning and maintenance services"
                className="w-full h-80 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl mb-4">Ready to Find Your Perfect PG?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied users who found their ideal living space and services through PG Finder
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => onNavigate('explore')}
              className="group bg-primary hover:bg-primary/90"
            >
              <Search className="mr-2 h-5 w-5" />
              Start Your Search
              <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              <ListPlus className="mr-2 h-5 w-5" />
              List Your Property
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}