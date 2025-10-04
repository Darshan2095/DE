import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { X, Star, MapPin, Users, Wifi, Car, Utensils, Dumbbell, Shirt, Home } from 'lucide-react';
import type { Room } from '../App';

interface PropertyComparisonProps {
  comparisonRooms: number[];
  rooms: Room[];
  onRemoveFromComparison: (roomId: number) => void;
  onClearComparison: () => void;
  onNavigateToRoom: (roomId: number) => void;
}

const amenityIcons: Record<string, any> = {
  'WiFi': Wifi,
  'AC': Home,
  'Parking': Car,
  'Food': Utensils,
  'Gym': Dumbbell,
  'Laundry': Shirt,
  'Pool': Home,
  'Housekeeping': Home
};

export function PropertyComparison({
  comparisonRooms,
  rooms,
  onRemoveFromComparison,
  onClearComparison,
  onNavigateToRoom
}: PropertyComparisonProps) {
  const comparisonData = comparisonRooms
    .map(id => rooms.find(room => room.id === id))
    .filter(Boolean) as Room[];

  if (comparisonData.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg mb-2">No properties to compare</h3>
        <p className="text-muted-foreground">Add properties from the explore page to compare them side by side</p>
      </div>
    );
  }

  const getHighlightClass = (value: number, values: number[], isLower = false) => {
    const max = Math.max(...values);
    const min = Math.min(...values);
    if (isLower) {
      return value === min && values.length > 1 ? 'text-green-600 font-medium' : '';
    }
    return value === max && values.length > 1 ? 'text-green-600 font-medium' : '';
  };

  const prices = comparisonData.map(room => room.price);
  const ratings = comparisonData.map(room => room.rating);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-2">Property Comparison</h2>
          <p className="text-muted-foreground">
            Comparing {comparisonData.length} of {comparisonRooms.length} properties
          </p>
        </div>
        <Button variant="outline" onClick={onClearComparison}>
          Clear All
        </Button>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {comparisonData.map((room) => (
          <Card key={room.id} className="relative">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg leading-tight">{room.name}</CardTitle>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onRemoveFromComparison(room.id)}
                  className="h-6 w-6 p-0 hover:bg-destructive hover:text-destructive-foreground"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="w-full h-32 bg-muted rounded-md"></div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Basic Info */}
              <div className="space-y-3">
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="text-sm">{room.location}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Price</span>
                  <span className={`text-lg font-medium ${getHighlightClass(room.price, prices, true)}`}>
                    ₹{room.price.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Rating</span>
                  <div className={`flex items-center ${getHighlightClass(room.rating, ratings)}`}>
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span>{room.rating}</span>
                    <span className="text-xs text-muted-foreground ml-1">
                      ({room.reviewCount})
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Room Type</span>
                  <Badge variant="secondary">{room.roomType}</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Gender</span>
                  <Badge variant="outline">{room.gender}</Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Availability</span>
                  <Badge variant={room.available ? "default" : "secondary"}>
                    {room.available ? "Available" : "Not Available"}
                  </Badge>
                </div>
              </div>

              <Separator />

              {/* Amenities */}
              <div>
                <h4 className="text-sm font-medium mb-3">Amenities</h4>
                <div className="grid grid-cols-2 gap-2">
                  {room.amenities.map((amenity) => {
                    const IconComponent = amenityIcons[amenity] || Home;
                    return (
                      <div key={amenity} className="flex items-center text-sm">
                        <IconComponent className="h-3 w-3 mr-2 text-muted-foreground" />
                        <span className="text-xs">{amenity}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2">
                  <span className="text-xs text-muted-foreground">
                    {room.amenities.length} amenities
                  </span>
                </div>
              </div>

              <Separator />

              {/* Actions */}
              <Button 
                className="w-full" 
                size="sm"
                onClick={() => onNavigateToRoom(room.id)}
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparison Summary */}
      {comparisonData.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium mb-2">Price Range</h4>
                <p className="text-sm text-muted-foreground">
                  ₹{Math.min(...prices).toLocaleString()} - ₹{Math.max(...prices).toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Difference: ₹{(Math.max(...prices) - Math.min(...prices)).toLocaleString()}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Rating Range</h4>
                <p className="text-sm text-muted-foreground">
                  {Math.min(...ratings)} - {Math.max(...ratings)} stars
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Average: {(ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)}
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">Common Amenities</h4>
                <div className="flex flex-wrap gap-1">
                  {Array.from(
                    new Set(
                      comparisonData
                        .map(room => room.amenities)
                        .reduce((acc, amenities) => 
                          acc.filter(amenity => amenities.includes(amenity)), 
                          comparisonData[0]?.amenities || []
                        )
                    )
                  ).slice(0, 3).map(amenity => (
                    <Badge key={amenity} variant="secondary" className="text-xs">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}