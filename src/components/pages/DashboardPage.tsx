import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { User, Heart, Calendar, Star, Settings, LogOut, MapPin, Phone, Mail, Edit2, Camera } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { toast } from 'sonner';
import type { User as UserType } from '../../App';

interface DashboardPageProps {
  user: UserType;
  onNavigate: (page: string, roomId?: number) => void;
  onSetUser: (user?: UserType) => void;
}

// Mock data
const mockBookings = [
  {
    id: 1,
    roomName: "Premium Single Room - Koramangala",
    location: "Koramangala, Bangalore",
    price: 18000,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2024-07-15",
    image: "modern bedroom"
  },
  {
    id: 2,
    roomName: "Double Sharing - Whitefield",
    location: "Whitefield, Bangalore", 
    price: 12000,
    status: "upcoming",
    startDate: "2024-03-01",
    endDate: "2024-09-01",
    image: "shared bedroom"
  }
];

const mockFavorites = [
  {
    id: 1,
    name: "Premium Single Room - Koramangala",
    location: "Koramangala, Bangalore",
    price: 18000,
    rating: 4.8,
    image: "modern bedroom"
  },
  {
    id: 3,
    name: "Luxury Studio - HSR Layout",
    location: "HSR Layout, Bangalore",
    price: 22000,
    rating: 4.9,
    image: "luxury studio"
  }
];

export function DashboardPage({ user, onNavigate, onSetUser }: DashboardPageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: '',
    bio: ''
  });

  const handleLogout = () => {
    onSetUser(undefined);
    toast.success('Logged out successfully');
    onNavigate('home');
  };

  const handleSaveProfile = () => {
    const updatedUser = { ...user, name: editForm.name, email: editForm.email };
    onSetUser(updatedUser);
    setIsEditing(false);
    toast.success('Profile updated successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'upcoming': return 'bg-blue-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl mb-2">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">Manage your bookings and profile</p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Profile Sidebar */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="relative inline-block">
                      <Avatar className="h-24 w-24 mb-4">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="text-xl">{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full">
                        <Camera className="h-4 w-4" />
                      </Button>
                    </div>
                    <h3 className="mb-1">{user.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{user.email}</p>
                    <Badge variant="secondary">Member since {user.joinedDate}</Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Bookings</span>
                      <span className="font-medium">2</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Favorites</span>
                      <span className="font-medium">{user.favorites.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Reviews</span>
                      <span className="font-medium">{user.reviews.length}</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full mt-6" onClick={() => setIsEditing(true)}>
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="bookings" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="bookings">
                    <Calendar className="h-4 w-4 mr-2" />
                    Bookings
                  </TabsTrigger>
                  <TabsTrigger value="favorites">
                    <Heart className="h-4 w-4 mr-2" />
                    Favorites
                  </TabsTrigger>
                  <TabsTrigger value="reviews">
                    <Star className="h-4 w-4 mr-2" />
                    Reviews
                  </TabsTrigger>
                  <TabsTrigger value="settings">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </TabsTrigger>
                </TabsList>

                {/* Bookings Tab */}
                <TabsContent value="bookings" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>My Bookings</CardTitle>
                      <CardDescription>View and manage your current and upcoming bookings</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {mockBookings.length > 0 ? (
                        <div className="space-y-4">
                          {mockBookings.map((booking) => (
                            <Card key={booking.id} className="border">
                              <CardContent className="p-4">
                                <div className="flex items-start space-x-4">
                                  <ImageWithFallback
                                    src=""
                                    alt={booking.roomName}
                                    className="w-16 h-16 rounded-lg object-cover"
                                  />
                                  <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                      <div>
                                        <h4 className="mb-1">{booking.roomName}</h4>
                                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                                          <MapPin className="h-3 w-3 mr-1" />
                                          {booking.location}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                          {booking.startDate} to {booking.endDate}
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <Badge className={getStatusColor(booking.status)}>
                                          {booking.status}
                                        </Badge>
                                        <div className="text-lg mt-1">₹{booking.price.toLocaleString()}</div>
                                        <div className="text-xs text-muted-foreground">per month</div>
                                      </div>
                                    </div>
                                    <div className="flex space-x-2 mt-3">
                                      <Button size="sm" variant="outline">View Details</Button>
                                      <Button size="sm" variant="outline">Contact Host</Button>
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <h3 className="mb-2">No bookings yet</h3>
                          <p className="text-muted-foreground mb-4">Start exploring properties to make your first booking</p>
                          <Button onClick={() => onNavigate('home')}>Browse Properties</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Favorites Tab */}
                <TabsContent value="favorites" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Saved Properties</CardTitle>
                      <CardDescription>Properties you've liked and saved for later</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {mockFavorites.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {mockFavorites.map((property) => (
                            <Card key={property.id} className="border hover:shadow-md transition-shadow">
                              <CardContent className="p-4">
                                <div className="space-y-3">
                                  <ImageWithFallback
                                    src=""
                                    alt={property.name}
                                    className="w-full h-32 rounded-lg object-cover"
                                  />
                                  <div>
                                    <h4 className="mb-1 line-clamp-2">{property.name}</h4>
                                    <div className="flex items-center text-sm text-muted-foreground mb-2">
                                      <MapPin className="h-3 w-3 mr-1" />
                                      {property.location}
                                    </div>
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <span className="text-lg">₹{property.price.toLocaleString()}</span>
                                        <span className="text-xs text-muted-foreground">/month</span>
                                      </div>
                                      <div className="flex items-center space-x-1">
                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                        <span className="text-xs">{property.rating}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex space-x-2">
                                    <Button size="sm" onClick={() => onNavigate('room-detail', property.id)}>
                                      View Details
                                    </Button>
                                    <Button size="sm" variant="outline">
                                      <Heart className="h-3 w-3 fill-red-500 text-red-500" />
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                          <h3 className="mb-2">No favorites yet</h3>
                          <p className="text-muted-foreground mb-4">Save properties you like to easily find them later</p>
                          <Button onClick={() => onNavigate('home')}>Explore Properties</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Reviews Tab */}
                <TabsContent value="reviews" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>My Reviews</CardTitle>
                      <CardDescription>Reviews you've written for properties and hosts</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <h3 className="mb-2">No reviews yet</h3>
                        <p className="text-muted-foreground mb-4">Share your experience by writing reviews after your stay</p>
                        <Button onClick={() => onNavigate('home')}>Find Properties</Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Settings Tab */}
                <TabsContent value="settings" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile Settings</CardTitle>
                      <CardDescription>Update your personal information and preferences</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {isEditing ? (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="name">Full Name</Label>
                              <Input
                                id="name"
                                value={editForm.name}
                                onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                              />
                            </div>
                            <div>
                              <Label htmlFor="email">Email</Label>
                              <Input
                                id="email"
                                type="email"
                                value={editForm.email}
                                onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                              />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              value={editForm.phone}
                              onChange={(e) => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                            />
                          </div>
                          <div className="flex space-x-2">
                            <Button onClick={handleSaveProfile}>Save Changes</Button>
                            <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Full Name</Label>
                              <div className="mt-1 p-2 bg-muted rounded-md">{user.name}</div>
                            </div>
                            <div>
                              <Label>Email</Label>
                              <div className="mt-1 p-2 bg-muted rounded-md">{user.email}</div>
                            </div>
                          </div>
                          <Button onClick={() => setIsEditing(true)}>
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit Profile
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Account Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Button variant="outline" className="w-full justify-start">
                        Change Password
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Privacy Settings
                      </Button>
                      <Button variant="destructive" className="w-full justify-start">
                        Delete Account
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}