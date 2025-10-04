import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Search, MapPin, IndianRupee, Users, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onSearch: (filters: any) => void;
}

export function Hero({ onSearch }: HeroProps) {
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [roomType, setRoomType] = useState('');

  const handleSearch = () => {
    onSearch({
      location,
      priceRange: budget ? [0, parseInt(budget)] : [5000, 25000],
      roomType,
      amenities: []
    });
  };

  return (
    <section className="relative min-h-[700px] flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/10 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent/5 rounded-full blur-2xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Trust indicators */}
          <div className="flex justify-center items-center space-x-6 mb-6">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>Verified Listings</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>24/7 Support</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center space-x-1">
              <TrendingUp className="h-3 w-3" />
              <span>Best Prices</span>
            </Badge>
          </div>

          <h1 className="text-4xl md:text-6xl mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Find Your Perfect PG Stay
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover comfortable, affordable, and fully-furnished paying guest accommodations 
            in prime locations across the city. Your ideal home away from home awaits.
          </p>

          {/* Enhanced Search Card */}
          <Card className="p-6 md:p-8 max-w-4xl mx-auto shadow-xl border-0 bg-background/80 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-end">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  Location
                </label>
                <Input
                  placeholder="Enter city or area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center">
                  <IndianRupee className="h-4 w-4 mr-1" />
                  Budget
                </label>
                <Select value={budget} onValueChange={setBudget}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10000">Under ₹10,000</SelectItem>
                    <SelectItem value="15000">Under ₹15,000</SelectItem>
                    <SelectItem value="20000">Under ₹20,000</SelectItem>
                    <SelectItem value="25000">Under ₹25,000</SelectItem>
                    <SelectItem value="30000">Under ₹30,000</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  Room Type
                </label>
                <Select value={roomType} onValueChange={setRoomType}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="single">Single Room</SelectItem>
                    <SelectItem value="double">Double Sharing</SelectItem>
                    <SelectItem value="triple">Triple Sharing</SelectItem>
                    <SelectItem value="dormitory">Dormitory</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleSearch} className="h-12 px-8 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 transition-all duration-300">
                <Search className="h-4 w-4 mr-2" />
                Search Now
              </Button>
            </div>
          </Card>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            <div className="text-center group">
              <div className="text-4xl mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">500+</div>
              <div className="text-sm text-muted-foreground">Happy Residents</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">50+</div>
              <div className="text-sm text-muted-foreground">Premium PGs</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl mb-2 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">15+</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}