import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LocationCardsProps {
  onNavigate: (page: 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
}

const locations = [
  {
    id: 'bangalore',
    name: 'Bangalore',
    subtitle: 'Silicon Valley of India',
    available: true,
    propertyCount: '500+ Properties',
    popularAreas: ['Koramangala', 'Whitefield', 'HSR Layout', 'Indiranagar'],
    image: 'https://images.unsplash.com/photo-1706241137081-4b5e0f038d88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5nYWxvcmUlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NTY0ODc5Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    subtitle: 'City of Pearls',
    available: false,
    propertyCount: 'Coming Soon',
    popularAreas: ['Hitech City', 'Gachibowli', 'Kondapur', 'Banjara Hills'],
    image: 'https://images.unsplash.com/photo-1601619933635-023753974a65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWRlcmFiYWQlMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NTY0ODc5MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'chennai',
    name: 'Chennai',
    subtitle: 'Gateway to South India',
    available: false,
    propertyCount: 'Coming Soon',
    popularAreas: ['Anna Nagar', 'Velachery', 'Adyar', 'OMR'],
    image: 'https://images.unsplash.com/photo-1712247262465-579164557797?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVubmFpJTIwY2l0eSUyMHNreWxpbmV8ZW58MXx8fHwxNzU2NDg3OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function LocationCards({ onNavigate }: LocationCardsProps) {
  const handleLocationClick = (location: typeof locations[0]) => {
    if (location.available) {
      onNavigate('explore-areas', undefined, location.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl mb-2">Choose Your City</h2>
        <p className="text-muted-foreground">
          Find the perfect PG accommodation in your preferred city
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {locations.map((location) => (
          <Card 
            key={location.id} 
            className={`relative overflow-hidden transition-all duration-300 ${
              location.available 
                ? 'hover:shadow-lg cursor-pointer group' 
                : 'opacity-75'
            }`}
            onClick={() => handleLocationClick(location)}
          >
            <CardContent className="p-0">
              {/* Image Section */}
              <div className="relative h-32 sm:h-40 bg-gradient-to-br from-blue-50 to-indigo-100">
                <ImageWithFallback
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  {location.available ? (
                    <Badge className="bg-green-500 text-white">
                      Available
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-orange-500 text-white">
                      Coming Soon
                    </Badge>
                  )}
                </div>

                {/* Location Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-1 mb-1">
                    <MapPin className="h-3 w-3" />
                    <span className="text-xs font-medium">{location.subtitle}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{location.name}</h3>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      {location.propertyCount}
                    </span>
                  </div>
                  {location.available && (
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  )}
                </div>

                {/* Popular Areas */}
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-medium">
                    Popular Areas:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {location.popularAreas.slice(0, 3).map((area) => (
                      <Badge key={area} variant="outline" className="text-xs px-2 py-0.5">
                        {area}
                      </Badge>
                    ))}
                    {location.popularAreas.length > 3 && (
                      <Badge variant="outline" className="text-xs px-2 py-0.5">
                        +{location.popularAreas.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-4">
                  <Button 
                    variant={location.available ? "default" : "secondary"} 
                    size="sm" 
                    className="w-full"
                    disabled={!location.available}
                  >
                    {location.available ? 'View Areas' : 'Notify Me'}
                    {location.available && <ArrowRight className="h-3 w-3 ml-1" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-6 p-4 bg-muted/50 rounded-lg">
        <p className="text-sm text-muted-foreground">
          Don't see your city? We're expanding rapidly!
        </p>
        <Button variant="link" size="sm" className="mt-1">
          Request New City
        </Button>
      </div>
    </div>
  );
}