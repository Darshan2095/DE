import { Button } from './ui/button';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Home, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Search, ListPlus, Settings } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: 'home' | 'room-detail' | 'faq' | 'explore' | 'explore-areas' | 'explore-properties') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Home className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-xl">PG Finder</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted platform for finding comfortable, verified PG accommodations and essential living services across India.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg">Our Services</h4>
            <div className="space-y-3">
              <button 
                onClick={() => onNavigate?.('explore')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Search className="h-4 w-4" />
                Find PG
              </button>
              <button className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <ListPlus className="h-4 w-4" />
                List Property
              </button>
              <button 
                onClick={() => onNavigate?.('faq')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <Settings className="h-4 w-4" />
                Essential Services
              </button>
              <button 
                onClick={() => onNavigate?.('home')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Property Management
              </button>
              <button className="block text-gray-300 hover:text-white transition-colors">
                Tenant Verification
              </button>
            </div>
          </div>

          {/* Popular Areas */}
          <div className="space-y-4">
            <h4 className="text-lg">Popular Areas</h4>
            <div className="space-y-2">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Koramangala, Bangalore</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Whitefield, Bangalore</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">HSR Layout, Bangalore</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Hitech City, Hyderabad</a>
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">Anna Nagar, Chennai</a>
              <button 
                onClick={() => onNavigate?.('explore')}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                View All Locations →
              </button>
            </div>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-4 w-4 text-primary" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@pgfinder.com</span>
              </div>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="h-4 w-4 mt-1 text-primary" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>
            </div>
            
            <div className="space-y-3 pt-2">
              <h5 className="text-sm font-medium">Newsletter</h5>
              <p className="text-sm text-gray-400">Get updates on new properties and services</p>
              <div className="flex space-x-2">
                <Input 
                  placeholder="Enter your email" 
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 focus:border-primary"
                />
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-400 text-sm">
            © 2024 PG Finder. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
            <a href="#cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
            <a href="#support" className="text-gray-400 hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}