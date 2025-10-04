import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Separator } from '../ui/separator';
import { ArrowLeft, Star, MapPin, Phone, Mail, Wifi, Car, Coffee, Shield, CheckCircle, Heart, GitCompare, Home, Users, Calendar, Ruler, Banknote, Building } from 'lucide-react';
import { ImageGallery } from '../ImageGallery';
import { PropertyReviews } from '../PropertyReviews';
import { toast } from 'sonner';
import { Toaster } from '../ui/sonner';
import { getRoomById } from '../../data/roomsData';

interface RoomDetailPageProps {
  roomId: number;
  onNavigate: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties', roomId?: number, location?: string) => void;
  favoriteRooms: number[];
  onToggleFavorite: (roomId: number) => void;
  onAddToComparison: (roomId: number) => void;
  comparisonRooms: number[];
}

const amenityIcons: Record<string, any> = {
  'WiFi': Wifi,
  'AC': Home,
  'Parking': Car,
  'Food': Coffee,
  'Gym': Users,
  'Pool': Home,
  'Laundry': Home,
  'Security': Shield,
  'Housekeeping': Home,
  'Shuttle': Car
};

export function RoomDetailPage({ 
  roomId, 
  onNavigate, 
  favoriteRooms, 
  onToggleFavorite, 
  onAddToComparison, 
  comparisonRooms 
}: RoomDetailPageProps) {
  const [showContactDialog, setShowContactDialog] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const room = getRoomById(roomId);
  const isFavorite = favoriteRooms.includes(roomId);
  const isInComparison = comparisonRooms.includes(roomId);
  const canAddToComparison = comparisonRooms.length < 4 && !isInComparison;

  if (!room) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => onNavigate('home')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>
        <div className="text-center mt-8">
          <h2>Room not found</h2>
        </div>
      </div>
    );
  }

  const handleContact = () => {
    toast.success('Message sent! The host will contact you soon.');
    setShowContactDialog(false);
    setContactForm({ name: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => onNavigate('home')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Search
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Images Gallery */}
            <div className="space-y-4">
              <ImageGallery images={room.images} propertyName={room.name} />
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="bg-white">
                  {room.gender}
                </Badge>
                <Badge variant={room.available ? "default" : "secondary"}>
                  {room.available ? "Available Now" : "Not Available"}
                </Badge>
              </div>
            </div>

            {/* Property Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-3xl mb-2">{room.name}</h1>
                    <div className="flex items-center text-muted-foreground mb-2">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{room.location}, Bangalore</span>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{room.rating}</span>
                        <span className="text-muted-foreground text-sm">({room.reviewCount} reviews)</span>
                      </div>
                      <Badge variant="secondary">{room.roomType} Room</Badge>
                      <Badge variant="outline">{room.furnishing}</Badge>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{room.description}</p>
              </div>

              {/* Property Info Grid */}
              <Card>
                <CardHeader>
                  <CardTitle>Property Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Property Type</p>
                        <p className="text-sm font-medium">{room.propertyType}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Area</p>
                        <p className="text-sm font-medium">{room.area}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Gender</p>
                        <p className="text-sm font-medium">{room.gender}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Home className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Furnishing</p>
                        <p className="text-sm font-medium">{room.furnishing}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card>
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {room.amenities.map((amenity) => {
                      const IconComponent = amenityIcons[amenity] || CheckCircle;
                      return (
                        <div key={amenity} className="flex items-center space-x-2">
                          <IconComponent className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{amenity}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Property Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Property Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {room.features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Nearby Places */}
              <Card>
                <CardHeader>
                  <CardTitle>Nearby Places</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {room.nearbyPlaces.map((place, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{place}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* House Rules */}
              <Card>
                <CardHeader>
                  <CardTitle>House Rules</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {room.rules.map((rule, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-orange-500 mt-0.5" />
                        <span className="text-sm">{rule}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Reviews */}
              <PropertyReviews 
                reviews={room.reviews}
                overallRating={room.rating}
                reviewCount={room.reviewCount}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 sticky top-24 self-start">
            {/* Booking Card */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl mb-1">₹{room.price.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">per month</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Security Deposit: ₹{room.deposit.toLocaleString()}
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Room Type:</span>
                    <Badge variant="secondary">{room.roomType}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Gender Preference:</span>
                    <Badge variant="outline">{room.gender}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Availability:</span>
                    <Badge variant={room.available ? "default" : "secondary"}>
                      {room.available ? "Available Now" : "Not Available"}
                    </Badge>
                  </div>
                  <Separator />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Property Type:</span>
                    <span className="text-sm">{room.propertyType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Area:</span>
                    <span className="text-sm">{room.area}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Favorite and Compare Buttons */}
                  <div className="flex gap-2 mb-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onToggleFavorite(roomId)}
                      className={`flex-1 ${isFavorite ? 'text-red-500 border-red-500' : ''}`}
                    >
                      <Heart className={`h-4 w-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
                      {isFavorite ? 'Favorited' : 'Favorite'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onAddToComparison(roomId)}
                      disabled={!canAddToComparison}
                      className={`flex-1 ${isInComparison ? 'text-blue-500 border-blue-500' : ''}`}
                    >
                      <GitCompare className={`h-4 w-4 mr-2 ${isInComparison ? 'fill-current' : ''}`} />
                      {isInComparison ? 'Added' : 'Compare'}
                    </Button>
                  </div>

                  {/* Contact Owner Dialog */}
                  <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
                    <DialogTrigger asChild>
                      <Button className="w-full" disabled={!room.available}>
                        <Mail className="h-4 w-4 mr-2" />
                        Contact Owner
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Send Inquiry to {room.hostName}</DialogTitle>
                        <DialogDescription>
                          Send a message to the property owner to inquire about availability and details.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Your Name</Label>
                          <Input
                            id="name"
                            value={contactForm.name}
                            onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            value={contactForm.phone}
                            onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                            placeholder="Enter your phone number"
                          />
                        </div>
                        <div>
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            value={contactForm.message}
                            onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                            placeholder="Hi, I'm interested in this room. Could you please provide more details?"
                            rows={4}
                          />
                        </div>
                        <Button onClick={handleContact} className="w-full">
                          Send Message
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Quick Contact Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-2" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Host Information */}
            <Card>
              <CardHeader>
                <CardTitle>Host Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-muted rounded-full flex items-center justify-center">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium">{room.hostName}</h4>
                      <p className="text-sm text-muted-foreground">Property Owner</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{room.hostPhone}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{room.hostEmail}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Banknote className="h-5 w-5" />
                  Pricing Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly Rent:</span>
                    <span className="font-medium">₹{room.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Security Deposit:</span>
                    <span className="font-medium">₹{room.deposit.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Initial Payment:</span>
                    <span>₹{(room.price + room.deposit).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Security deposit is refundable upon checkout
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}