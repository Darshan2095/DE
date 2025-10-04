import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, MapPin, ArrowRight, Home, Zap } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ExploreAreasPageProps {
  onNavigate: (page: 'home' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  selectedLocation: string;
}

// Area data structure
const areaData = {
  bangalore: {
    name: 'Bangalore',
    banner: {
      title: 'Discover Premium PG Accommodations in Bangalore',
      subtitle: 'Find your perfect home in India\'s Silicon Valley',
      image: 'https://images.unsplash.com/photo-1706241137081-4b5e0f038d88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5nYWxvcmUlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NTY0ODc5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    areas: [
      {
        id: 'koramangala',
        name: 'Koramangala',
        description: 'Heart of Bangalore\'s startup ecosystem',
        propertyCount: 45,
        avgPrice: 18000,
        image: 'https://images.unsplash.com/photo-1652035247233-b4b077703f47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JhbWFuZ2FsYSUyMGJhbmdhbG9yZXxlbnwxfHx8fDE3NTY0ODc5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['IT Hub', 'Nightlife', 'Restaurants'],
        subAreas: [
          'Koramangala 1st Block',
          'Koramangala 4th Block', 
          'Koramangala 5th Block',
          'Koramangala 6th Block',
          'Koramangala 7th Block',
          'Koramangala 8th Block'
        ]
      },
      {
        id: 'whitefield',
        name: 'Whitefield',
        description: 'Major IT corridor with modern amenities',
        propertyCount: 52,
        avgPrice: 15000,
        image: 'https://images.unsplash.com/photo-1559998852-f8ab898d889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGluZGlhfGVufDF8fHx8MTc1NjQ4Nzk0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['IT Parks', 'Shopping', 'Metro Connectivity'],
        subAreas: [
          'ITPL Main Road',
          'Brookefield',
          'Marathahalli',
          'Kadugodi',
          'Whitefield Main Road',
          'Phoenix Marketcity Area'
        ]
      },
      {
        id: 'hsr-layout',
        name: 'HSR Layout',
        description: 'Residential paradise with great connectivity',
        propertyCount: 38,
        avgPrice: 16000,
        image: 'https://images.unsplash.com/photo-1559998852-f8ab898d889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGluZGlhfGVufDF8fHx8MTc1NjQ4Nzk0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['Family Friendly', 'Parks', 'Metro Access'],
        subAreas: [
          'HSR Sector 1',
          'HSR Sector 2',
          'HSR Sector 3',
          'HSR Sector 4',
          'HSR Sector 6',
          'BDA Complex'
        ]
      },
      {
        id: 'indiranagar',
        name: 'Indiranagar',
        description: 'Vibrant cultural hub with luxury living',
        propertyCount: 29,
        avgPrice: 22000,
        image: 'https://images.unsplash.com/photo-1559998852-f8ab898d889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGluZGlhfGVufDF8fHx8MTc1NjQ4Nzk0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['Premium Living', 'Cultural Scene', 'Fine Dining'],
        subAreas: [
          'Indiranagar 12th Main',
          'HAL 2nd Stage',
          'CMH Road',
          '100 Feet Road',
          'Defence Colony',
          'Domlur'
        ]
      },
      {
        id: 'electronic-city',
        name: 'Electronic City',
        description: 'Premier IT destination with modern infrastructure',
        propertyCount: 41,
        avgPrice: 14000,
        image: 'https://images.unsplash.com/photo-1559998852-f8ab898d889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGluZGlhfGVufDF8fHx8MTc1NjQ4Nzk0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['IT Hub', 'Affordable', 'Tech Parks'],
        subAreas: [
          'Electronic City Phase 1',
          'Electronic City Phase 2',
          'Bommanahalli',
          'Hongasandra',
          'Begur',
          'Hebbagodi'
        ]
      },
      {
        id: 'btm-layout',
        name: 'BTM Layout',
        description: 'Budget-friendly area with good connectivity',
        propertyCount: 33,
        avgPrice: 12000,
        image: 'https://images.unsplash.com/photo-1559998852-f8ab898d889e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZyUyMGluZGlhfGVufDF8fHx8MTc1NjQ4Nzk0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        highlights: ['Budget Friendly', 'Transport Hub', 'Local Markets'],
        subAreas: [
          'BTM 1st Stage',
          'BTM 2nd Stage',
          'Silk Board',
          'Madiwala',
          'Tavarekere',
          'J P Nagar'
        ]
      }
    ]
  }
};

export function ExploreAreasPage({ onNavigate, selectedLocation }: ExploreAreasPageProps) {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);
  const locationData = areaData[selectedLocation as keyof typeof areaData];

  if (!locationData) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <Button variant="ghost" onClick={() => onNavigate('home')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <div className="text-center mt-8">
            <h2>Location not found</h2>
          </div>
        </div>
      </div>
    );
  }

  const handleAreaClick = (areaId: string) => {
    onNavigate('explore-properties', undefined, areaId);
  };

  const toggleAreaExpansion = (areaId: string) => {
    setExpandedArea(expandedArea === areaId ? null : areaId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => onNavigate('home')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <h1 className="font-semibold">{locationData.name} Areas</h1>
            <div /> {/* Spacer */}
          </div>
        </div>
      </div>

      {/* Banner Section */}
      <div className="relative h-48 md:h-64 bg-gradient-to-r from-blue-600 to-purple-600">
        <ImageWithFallback
          src=""
          alt={locationData.banner.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center text-center text-white p-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              {locationData.banner.title}
            </h1>
            <p className="text-sm md:text-base opacity-90">
              {locationData.banner.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">
                {locationData.areas.reduce((sum, area) => sum + area.propertyCount, 0)}+
              </div>
              <div className="text-xs text-muted-foreground">Properties</div>
            </div>
            <div>
              <div className="text-lg font-bold text-primary">{locationData.areas.length}</div>
              <div className="text-xs text-muted-foreground">Areas</div>
            </div>
            <div>
              <div className="text-lg font-bold text-primary">
                ₹{Math.min(...locationData.areas.map(a => a.avgPrice)).toLocaleString()}+
              </div>
              <div className="text-xs text-muted-foreground">Starting From</div>
            </div>
          </div>
        </div>
      </div>

      {/* Areas Grid */}
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-4">
          {locationData.areas.map((area) => (
            <Card key={area.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex">
                  {/* Image Section */}
                  <div className="w-24 md:w-32 h-24 md:h-32 flex-shrink-0 relative">
                    <ImageWithFallback
                      src=""
                      alt={area.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-base">{area.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {area.description}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAreaClick(area.id)}
                        className="ml-2 flex-shrink-0"
                      >
                        <Home className="h-3 w-3 mr-1" />
                        View PGs
                      </Button>
                    </div>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {area.highlights.map((highlight) => (
                        <Badge key={highlight} variant="secondary" className="text-xs px-2 py-0.5">
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    {/* Stats Row */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Home className="h-3 w-3" />
                          {area.propertyCount} PGs
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          From ₹{area.avgPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Sub Areas Toggle */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleAreaExpansion(area.id)}
                      className="h-auto p-0 text-xs text-primary hover:bg-transparent"
                    >
                      {expandedArea === area.id ? 'Hide' : 'Show'} Sub Areas
                      <ArrowRight 
                        className={`h-3 w-3 ml-1 transition-transform ${
                          expandedArea === area.id ? 'rotate-90' : ''
                        }`} 
                      />
                    </Button>

                    {/* Expanded Sub Areas */}
                    {expandedArea === area.id && (
                      <div className="mt-3 pt-3 border-t">
                        <div className="grid grid-cols-2 gap-2">
                          {area.subAreas.map((subArea) => (
                            <div 
                              key={subArea}
                              className="flex items-center text-xs text-muted-foreground p-2 bg-muted/50 rounded cursor-pointer hover:bg-muted transition-colors"
                              onClick={() => handleAreaClick(area.id)}
                            >
                              <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
                              <span className="line-clamp-1">{subArea}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-8 text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h3 className="font-semibold mb-2">Can't find your preferred area?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            We're constantly adding new properties across Bangalore
          </p>
          <Button variant="outline" size="sm">
            Request New Area
          </Button>
        </div>
      </div>
    </div>
  );
}