import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Star, Heart, GitCompare, Maximize2 } from 'lucide-react';
import type { Room } from '../App';

// Mock coordinates for Bangalore locations
const locationCoordinates: Record<string, { lat: number; lng: number }> = {
  'Koramangala': { lat: 12.9279, lng: 77.6271 },
  'Whitefield': { lat: 12.9698, lng: 77.7500 },
  'HSR Layout': { lat: 12.9088, lng: 77.6414 },
  'Indiranagar': { lat: 12.9716, lng: 77.6412 },
  'BTM Layout': { lat: 12.9165, lng: 77.6101 },
  'Electronic City': { lat: 12.8456, lng: 77.6603 },
  'Marathahalli': { lat: 12.9591, lng: 77.7050 },
  'JP Nagar': { lat: 12.9082, lng: 77.5833 },
  'Bellandur': { lat: 12.9200, lng: 77.6730 },
  'Sarjapur': { lat: 12.8970, lng: 77.6897 },
  'Brigade Road': { lat: 12.9716, lng: 77.6033 },
  'Banashankari': { lat: 12.9250, lng: 77.5667 }
};

interface PropertyMapProps {
  rooms: Room[];
  onRoomClick: (roomId: number) => void;
  favoriteRooms: number[];
  onToggleFavorite: (roomId: number) => void;
  onAddToComparison: (roomId: number) => void;
  comparisonRooms: number[];
}

export function PropertyMap({ 
  rooms, 
  onRoomClick, 
  favoriteRooms, 
  onToggleFavorite, 
  onAddToComparison,
  comparisonRooms 
}: PropertyMapProps) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [mapCenter, setMapCenter] = useState({ lat: 12.9716, lng: 77.5946 }); // Bangalore center

  // Add coordinates to rooms
  const roomsWithCoords = rooms.map(room => ({
    ...room,
    coordinates: locationCoordinates[room.location] || { lat: 12.9716, lng: 77.5946 }
  }));

  // Mock map bounds
  const mapBounds = {
    north: 13.1,
    south: 12.8,
    east: 77.8,
    west: 77.4
  };

  // Convert lat/lng to pixel position (mock implementation)
  const coordsToPixels = (lat: number, lng: number) => {
    const x = ((lng - mapBounds.west) / (mapBounds.east - mapBounds.west)) * 800;
    const y = ((mapBounds.north - lat) / (mapBounds.north - mapBounds.south)) * 600;
    return { x, y };
  };

  return (
    <div className="relative w-full h-[600px] bg-muted rounded-lg overflow-hidden">
      {/* Mock Map Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)
          `
        }}
      >
        {/* Grid overlay for map feel */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>

      {/* Location Labels */}
      <div className="absolute top-4 left-4 z-20">
        <Badge variant="outline" className="bg-background">
          Bangalore, Karnataka
        </Badge>
      </div>

      {/* Property Markers */}
      {roomsWithCoords.map((room) => {
        const position = coordsToPixels(room.coordinates!.lat, room.coordinates!.lng);
        return (
          <div
            key={room.id}
            className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              left: `${Math.max(0, Math.min(100, (position.x / 800) * 100))}%`,
              top: `${Math.max(0, Math.min(100, (position.y / 600) * 100))}%`
            }}
            onClick={() => setSelectedRoom(room)}
          >
            {/* Price Marker */}
            <div className="relative">
              <div 
                className={`
                  bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm shadow-lg
                  hover:scale-110 transition-transform duration-200
                  ${selectedRoom?.id === room.id ? 'ring-2 ring-blue-500 scale-110' : ''}
                `}
              >
                ₹{(room.price / 1000)}k
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-primary"></div>
            </div>
          </div>
        );
      })}

      {/* Selected Room Info Card */}
      {selectedRoom && (
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <Card className="max-w-md">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-20 h-16 bg-muted rounded-md flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-medium truncate">{selectedRoom.name}</h3>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {selectedRoom.location}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div className="text-lg font-medium">₹{selectedRoom.price.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">per month</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                      {selectedRoom.rating}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {selectedRoom.roomType}
                    </Badge>
                    <Badge variant={selectedRoom.available ? "default" : "secondary"} className="text-xs">
                      {selectedRoom.available ? "Available" : "Not Available"}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <Button
                      size="sm"
                      onClick={() => onRoomClick(selectedRoom.id)}
                    >
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onToggleFavorite(selectedRoom.id)}
                      className={favoriteRooms.includes(selectedRoom.id) ? 'text-red-500' : ''}
                    >
                      <Heart 
                        className={`h-4 w-4 ${favoriteRooms.includes(selectedRoom.id) ? 'fill-current' : ''}`} 
                      />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onAddToComparison(selectedRoom.id)}
                      disabled={comparisonRooms.includes(selectedRoom.id) || comparisonRooms.length >= 4}
                    >
                      <GitCompare className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedRoom(null)}
                    >
                      ×
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 z-20">
        <Card>
          <CardContent className="p-3">
            <div className="text-xs text-muted-foreground">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 bg-primary rounded"></div>
                Available Properties
              </div>
              <div>Click markers for details</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}