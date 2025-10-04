import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Star, MapPin, Eye, Heart, GitCompare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Room } from '../App';

let img = 'https://alexandro.in/image/pune/yourspace-vimannagar/4.jpg';
let img2 = 'https://zolostays.com/blog/wp-content/uploads/2023/11/Zolo_Mustard_PG_in_Marathahalli.webp';
let img3 = 'https://gsh-cdn.sgp1.cdn.digitaloceanspaces.com/assets/img/no-broker-indore/PRT836/room-on-rent-in-indore/pg-in-new-gayatri-nagar_1713338684.jpg';
let img4 = 'https://img.theweek.in/content/dam/week/news/biz-tech/images/2018/7/27/pg-accomodation.jpg';

interface RoomCardProps {
  room: Room;
  onViewDetails: () => void;
  favoriteRooms?: number[];
  onToggleFavorite?: (roomId: number) => void;
  onAddToComparison?: (roomId: number) => void;
  comparisonRooms?: number[];
}

export function RoomCard({ 
  room, 
  onViewDetails, 
  favoriteRooms = [], 
  onToggleFavorite, 
  onAddToComparison, 
  comparisonRooms = [] 
}: RoomCardProps) {
  const isFavorite = favoriteRooms.includes(room.id);
  const isInComparison = comparisonRooms.includes(room.id);
  const canAddToComparison = comparisonRooms.length < 4 && !isInComparison;
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <ImageWithFallback
          src={img}
          alt={room.name}
          className="w-full h-48 object-cover"
        />
        
        {/* Gender badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-black">
            {room.gender}
          </Badge>
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {onToggleFavorite && (
            <Button
              size="sm"
              variant="outline"
              className={`h-8 w-8 p-0 bg-white/90 backdrop-blur-sm border-0 ${isFavorite ? 'text-red-500' : 'text-muted-foreground'} hover:text-red-500`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(room.id);
              }}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
          )}
          {onAddToComparison && (
            <Button
              size="sm"
              variant="outline"
              className={`h-8 w-8 p-0 bg-white/90 backdrop-blur-sm border-0 ${isInComparison ? 'text-blue-500' : 'text-muted-foreground'} hover:text-blue-500`}
              onClick={(e) => {
                e.stopPropagation();
                if (canAddToComparison) {
                  onAddToComparison(room.id);
                }
              }}
              disabled={!canAddToComparison}
            >
              <GitCompare className={`h-4 w-4 ${isInComparison ? 'fill-current' : ''}`} />
            </Button>
          )}
        </div>

        {/* Rating */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center space-x-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{room.rating}</span>
            <span className="text-xs text-muted-foreground">({room.reviewCount})</span>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-2 line-clamp-2">{room.name}</h3>
        
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{room.location}</span>
        </div>

        <div className="mb-4">
          <div className="flex items-baseline space-x-1">
            <span className="text-lg">₹{room.price.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
          <div className="text-xs text-muted-foreground capitalize">
            {room.roomType}
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1 mb-4">
          {room.amenities.slice(0, 4).map((amenity) => (
            <Badge key={amenity} variant="outline" className="text-xs">
              {amenity}
            </Badge>
          ))}
        </div>

        <Button 
          variant="outline" 
          className="w-full"
          onClick={onViewDetails}
          disabled={!room.available}
        >
          <Eye className="h-4 w-4 mr-2" />
          {room.available ? 'View Details' : 'Not Available'}
        </Button>
      </CardContent>
    </Card>
  );
}